<?php

namespace App\Services\Booking;

use App\Models\Extra;
use App\Models\Location;
use App\Models\Reservation;
use App\Models\Vehicle;
use Carbon\CarbonImmutable;
use Closure;
use Illuminate\Database\Connection;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Throwable;
use UnexpectedValueException;

class ConfirmReservation
{
    public function __construct(
        private readonly RentalCalendar $calendar,
        private readonly QuoteCalculator $quotes,
        private readonly Occupancy $occupancy,
    ) {}

    /**
     * @param  list<int>  $sessionTimes
     */
    public function confirm(Draft $draft, array $sessionTimes, string $ip): ConfirmOutcome
    {
        if ($draft->vehicleId === null) {
            return ConfirmOutcome::refused('incomplete', 'vehicle');
        }

        if ($draft->driverEmail === null || $draft->locationId === null || $draft->pickupAt === null || $draft->returnAt === null) {
            return ConfirmOutcome::refused('incomplete', 'details');
        }

        if (! in_array($draft->paymentMethod, ['knet', 'credit_card', 'pay_at_handover'], true)) {
            return ConfirmOutcome::refused('incomplete', 'payment');
        }

        $location = Location::query()->find($draft->locationId);

        if (! $location instanceof Location) {
            return ConfirmOutcome::refused('incomplete', 'details');
        }

        try {
            $window = $this->calendar->describe(
                CarbonImmutable::parse($draft->pickupAt, 'Asia/Kuwait'),
                CarbonImmutable::parse($draft->returnAt, 'Asia/Kuwait'),
                CarbonImmutable::now('Asia/Kuwait'),
            );
        } catch (InvalidRentalWindow $exception) {
            return ConfirmOutcome::refused('window', 'details', $exception->reason);
        }

        if ($this->blocked($sessionTimes, $ip)) {
            return ConfirmOutcome::refused('cap', 'vehicle');
        }

        $existing = Reservation::query()->where('wizard_token', $draft->token)->first();

        if ($existing instanceof Reservation) {
            return ConfirmOutcome::booked($existing, false);
        }

        $outcome = $this->write(function () use ($draft, $sessionTimes, $ip, $location, $window): ConfirmOutcome {
            if ($this->blocked($sessionTimes, $ip)) {
                return ConfirmOutcome::refused('cap', 'vehicle');
            }

            $vehicle = Vehicle::query()->whereKey($draft->vehicleId)->lockForUpdate()->first();

            if (! $vehicle instanceof Vehicle || ! $this->occupancy->isAvailable($vehicle, $window->heldDates)) {
                return ConfirmOutcome::refused('sold_out', 'vehicle');
            }

            $again = Reservation::query()->where('wizard_token', $draft->token)->first();

            if ($again instanceof Reservation) {
                return ConfirmOutcome::booked($again, false);
            }

            $quote = $this->quotes->quote(
                Money::scale($vehicle->getRawOriginal('daily_rate')),
                $window->billedDays,
                $this->extras($draft->extraIds),
                $location->isAirport(),
            );

            $saved = $this->insert($draft, $vehicle, $location, $window, $quote);

            return ConfirmOutcome::booked($saved['reservation'], $saved['created']);
        });

        if ($outcome->created) {
            $this->rememberIp($ip);
        }

        return $outcome;
    }

    /**
     * @param  list<int>  $extraIds
     * @return list<array{code: string, name: string, daily_price: numeric-string, requires_airport: bool}>
     */
    private function extras(array $extraIds): array
    {
        if ($extraIds === []) {
            return [];
        }

        $rows = [];

        foreach (Extra::query()->whereIn('id', $extraIds)->get() as $extra) {
            $rows[] = [
                'code' => $extra->code,
                'name' => $extra->name,
                'daily_price' => Money::scale($extra->getRawOriginal('daily_price')),
                'requires_airport' => $extra->requires_airport,
            ];
        }

        return $rows;
    }

    /**
     * @return array{reservation: Reservation, created: bool}
     */
    private function insert(Draft $draft, Vehicle $vehicle, Location $location, RentalWindow $window, Quote $quote): array
    {
        $payload = [
            'vehicle_id' => $vehicle->id,
            'location_id' => $location->id,
            'pickup_at' => $draft->pickupAt,
            'return_at' => $draft->returnAt,
            'pickup_on' => $window->pickupOn,
            'return_on' => $window->returnOn,
            'hold_until' => $window->holdUntil,
            'billed_days' => $window->billedDays,
            'daily_rate' => Money::scale($vehicle->getRawOriginal('daily_rate')),
            'extras_total' => $quote->extrasTotal,
            'vat' => $quote->vat,
            'total' => $quote->total,
            'payment_method' => $draft->paymentMethod,
            'wizard_token' => $draft->token,
            'status' => 'confirmed',
            'driver_name' => $draft->driverName,
            'driver_email' => $draft->driverEmail,
            'driver_mobile' => $draft->driverMobile,
            'driver_nationality' => $draft->driverNationality,
            'age_band' => $draft->ageBand,
            'flight_number' => $draft->flightNumber,
        ];

        for ($attempt = 0; $attempt < 5; $attempt++) {
            try {
                $reservation = Reservation::query()->create([
                    ...$payload,
                    'reference' => $this->reference(),
                ]);

                foreach ($quote->lines as $line) {
                    $reservation->lines()->create([
                        'code' => $line['code'],
                        'name' => $line['name'],
                        'daily_price' => $line['daily_price'],
                        'line_total' => $line['line_total'],
                    ]);
                }

                return ['reservation' => $reservation, 'created' => true];
            } catch (UniqueConstraintViolationException) {
                $existing = Reservation::query()->where('wizard_token', $draft->token)->first();

                if ($existing instanceof Reservation) {
                    return ['reservation' => $existing, 'created' => false];
                }
            }
        }

        throw new UnexpectedValueException('A booking reference could not be reserved.');
    }

    private function reference(): string
    {
        return 'AIR-KW-'.str_pad((string) random_int(0, 99999), 5, '0', STR_PAD_LEFT);
    }

    /**
     * @param  list<int>  $sessionTimes
     */
    private function blocked(array $sessionTimes, string $ip): bool
    {
        return $this->recent($sessionTimes) >= 5 || $this->recent($this->ipTimes($ip)) >= 5;
    }

    /**
     * @param  list<int>  $times
     */
    private function recent(array $times): int
    {
        $cutoff = now()->subHour()->getTimestamp();

        return count(array_filter($times, fn (int $time): bool => $time >= $cutoff));
    }

    /**
     * @return list<int>
     */
    private function ipTimes(string $ip): array
    {
        $stored = Cache::get($this->ipKey($ip), []);

        if (! is_array($stored)) {
            return [];
        }

        $times = [];

        foreach ($stored as $time) {
            if (is_int($time)) {
                $times[] = $time;
            }
        }

        return $times;
    }

    private function rememberIp(string $ip): void
    {
        $cutoff = now()->subHour()->getTimestamp();
        $times = array_values(array_filter(
            $this->ipTimes($ip),
            fn (int $time): bool => $time >= $cutoff,
        ));
        $times[] = now()->getTimestamp();
        Cache::put($this->ipKey($ip), $times, now()->addHour());
    }

    private function ipKey(string $ip): string
    {
        return 'booking.ip.'.hash('sha256', $ip);
    }

    private function write(Closure $callback): ConfirmOutcome
    {
        $connection = DB::connection();

        if ($connection->getDriverName() === 'sqlite' && $connection->transactionLevel() === 0) {
            $pdo = $connection->getPdo();
            $pdo->exec('BEGIN IMMEDIATE');

            try {
                $result = $this->outcome($callback());
                $pdo->exec('COMMIT');

                return $result;
            } catch (Throwable $exception) {
                $pdo->exec('ROLLBACK');

                throw $exception;
            }
        }

        return $connection->transaction(function (Connection $bound) use ($callback): ConfirmOutcome {
            if ($bound->transactionLevel() < 1) {
                throw new UnexpectedValueException('The booking transaction did not start.');
            }

            return $this->outcome($callback());
        });
    }

    private function outcome(mixed $value): ConfirmOutcome
    {
        if (! $value instanceof ConfirmOutcome) {
            throw new UnexpectedValueException('The booking transaction did not finish.');
        }

        return $value;
    }
}
