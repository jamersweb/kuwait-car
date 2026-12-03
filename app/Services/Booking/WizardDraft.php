<?php

namespace App\Services\Booking;

use App\Models\Extra;
use App\Models\Location;
use App\Models\Reservation;
use Illuminate\Support\Str;

class WizardDraft
{
    private const DRAFT = 'booking.draft';

    private const CONFIRMATION = 'booking.confirmation_id';

    private const TIMES = 'booking.confirmed_at';

    public function read(): Draft
    {
        $stored = session(self::DRAFT);
        $draft = $this->fromSession(is_array($stored) ? $stored : null);

        if (! is_array($stored) || ($stored['token'] ?? null) !== $draft->token) {
            $this->write($draft);
        }

        return $draft;
    }

    public function selectVehicle(int $vehicleId): void
    {
        $draft = $this->read();

        if (Reservation::query()->where('wizard_token', $draft->token)->exists()) {
            $draft->token = (string) Str::uuid();
        }

        $draft->vehicleId = $vehicleId;
        $draft->extraIds = $this->keepExtras($draft->extraIds, $draft->locationId);
        $this->write($draft);
    }

    public function renewIfUsed(): void
    {
        $draft = $this->read();

        if (! Reservation::query()->where('wizard_token', $draft->token)->exists()) {
            return;
        }

        $draft->token = (string) Str::uuid();
        $draft->extraIds = $this->keepExtras($draft->extraIds, $draft->locationId);
        $this->write($draft);
    }

    public function setLocation(int $locationId): void
    {
        $draft = $this->read();
        $draft->locationId = $locationId;
        $draft->extraIds = $this->keepExtras($draft->extraIds, $locationId);
        $this->write($draft);
    }

    public function setFlight(string $flight): void
    {
        $draft = $this->read();

        if ($draft->driverEmail !== null) {
            return;
        }

        $draft->flightNumber = mb_substr(trim($flight), 0, 40);
        $this->write($draft);
    }

    public function saveTrip(
        int $locationId,
        string $pickupAt,
        string $returnAt,
        string $driverName,
        string $driverEmail,
        string $driverMobile,
        string $driverNationality,
        string $ageBand,
        ?string $flightNumber,
    ): void {
        $draft = $this->read();

        if ($draft->driverEmail === null) {
            session()->regenerate();
        }

        $draft->locationId = $locationId;
        $draft->pickupAt = $pickupAt;
        $draft->returnAt = $returnAt;
        $draft->driverName = $driverName;
        $draft->driverEmail = $driverEmail;
        $draft->driverMobile = $driverMobile;
        $draft->driverNationality = $driverNationality;
        $draft->ageBand = $ageBand;
        $draft->flightNumber = $flightNumber;
        $draft->extraIds = $this->keepExtras($draft->extraIds, $locationId);
        $this->write($draft);
    }

    /**
     * @param  list<int>  $extraIds
     */
    public function saveExtras(array $extraIds): void
    {
        $draft = $this->read();
        $draft->extraIds = $this->keepExtras($extraIds, $draft->locationId);
        $this->write($draft);
    }

    public function savePayment(string $method): void
    {
        $draft = $this->read();
        $draft->paymentMethod = $method;
        $this->write($draft);
    }

    public function pushConfirmedAt(int $timestamp): void
    {
        $cutoff = now()->subHour()->getTimestamp();
        $times = array_values(array_filter(
            $this->confirmedAt(),
            fn (int $time): bool => $time >= $cutoff,
        ));
        $times[] = $timestamp;
        session([self::TIMES => $times]);
    }

    /**
     * @return list<int>
     */
    public function confirmedAt(): array
    {
        $stored = session(self::TIMES, []);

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

    public function rotate(): void
    {
        session()->regenerate();
    }

    public function rememberConfirmation(int $id): void
    {
        session([self::CONFIRMATION => $id]);
    }

    public function confirmationId(): ?int
    {
        $id = session(self::CONFIRMATION);

        if (is_int($id)) {
            return $id;
        }

        if (is_string($id) && ctype_digit($id)) {
            return (int) $id;
        }

        return null;
    }

    /**
     * @param  list<int>  $extraIds
     * @return list<int>
     */
    public function keepExtras(array $extraIds, ?int $locationId): array
    {
        if ($extraIds === []) {
            return [];
        }

        $airport = $locationId !== null && Location::query()
            ->whereKey($locationId)
            ->where('slug', 'airport')
            ->exists();

        $kept = [];

        foreach (Extra::query()->whereIn('id', $extraIds)->when(! $airport, fn ($query) => $query->where('requires_airport', false))->pluck('id') as $id) {
            if (is_int($id)) {
                $kept[] = $id;
            } elseif (is_string($id) && ctype_digit($id)) {
                $kept[] = (int) $id;
            }
        }

        return $kept;
    }

    private function write(Draft $draft): void
    {
        session([self::DRAFT => [
            'token' => $draft->token,
            'vehicle_id' => $draft->vehicleId,
            'location_id' => $draft->locationId,
            'pickup_at' => $draft->pickupAt,
            'return_at' => $draft->returnAt,
            'driver_name' => $draft->driverName,
            'driver_email' => $draft->driverEmail,
            'driver_mobile' => $draft->driverMobile,
            'driver_nationality' => $draft->driverNationality,
            'age_band' => $draft->ageBand,
            'flight_number' => $draft->flightNumber,
            'extra_ids' => $draft->extraIds,
            'payment_method' => $draft->paymentMethod,
        ]]);
    }

    /**
     * @param  array<mixed, mixed>|null  $stored
     */
    private function fromSession(?array $stored): Draft
    {
        $token = is_array($stored) && is_string($stored['token'] ?? null) && $stored['token'] !== ''
            ? $stored['token']
            : (string) Str::uuid();

        return new Draft(
            token: $token,
            vehicleId: $this->intOrNull(is_array($stored) ? ($stored['vehicle_id'] ?? null) : null),
            locationId: $this->intOrNull(is_array($stored) ? ($stored['location_id'] ?? null) : null),
            pickupAt: $this->stringOrNull(is_array($stored) ? ($stored['pickup_at'] ?? null) : null),
            returnAt: $this->stringOrNull(is_array($stored) ? ($stored['return_at'] ?? null) : null),
            driverName: $this->stringOrNull(is_array($stored) ? ($stored['driver_name'] ?? null) : null),
            driverEmail: $this->stringOrNull(is_array($stored) ? ($stored['driver_email'] ?? null) : null),
            driverMobile: $this->stringOrNull(is_array($stored) ? ($stored['driver_mobile'] ?? null) : null),
            driverNationality: $this->stringOrNull(is_array($stored) ? ($stored['driver_nationality'] ?? null) : null),
            ageBand: $this->stringOrNull(is_array($stored) ? ($stored['age_band'] ?? null) : null),
            flightNumber: $this->stringOrNull(is_array($stored) ? ($stored['flight_number'] ?? null) : null),
            extraIds: $this->intList(is_array($stored) ? ($stored['extra_ids'] ?? null) : null),
            paymentMethod: $this->stringOrNull(is_array($stored) ? ($stored['payment_method'] ?? null) : null),
        );
    }

    private function intOrNull(mixed $value): ?int
    {
        if (is_int($value)) {
            return $value;
        }

        if (is_string($value) && ctype_digit($value)) {
            return (int) $value;
        }

        return null;
    }

    private function stringOrNull(mixed $value): ?string
    {
        return is_string($value) && $value !== '' ? $value : null;
    }

    /**
     * @return list<int>
     */
    private function intList(mixed $value): array
    {
        if (! is_array($value)) {
            return [];
        }

        $ids = [];

        foreach ($value as $item) {
            $id = $this->intOrNull($item);

            if ($id !== null) {
                $ids[] = $id;
            }
        }

        return $ids;
    }
}
