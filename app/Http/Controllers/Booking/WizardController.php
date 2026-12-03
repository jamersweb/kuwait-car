<?php

namespace App\Http\Controllers\Booking;

use App\Http\Controllers\Controller;
use App\Http\Controllers\Public\VehiclePayload;
use App\Http\Requests\Booking\SelectVehicleRequest;
use App\Http\Requests\Booking\StoreExtrasRequest;
use App\Http\Requests\Booking\StorePaymentRequest;
use App\Http\Requests\Booking\StoreTripRequest;
use App\Models\Category;
use App\Models\Extra;
use App\Models\Location;
use App\Models\Reservation;
use App\Models\ReservationLine;
use App\Models\Vehicle;
use App\Services\Booking\ConfirmReservation;
use App\Services\Booking\Draft;
use App\Services\Booking\InvalidRentalWindow;
use App\Services\Booking\Money;
use App\Services\Booking\Quote;
use App\Services\Booking\QuoteCalculator;
use App\Services\Booking\RentalCalendar;
use App\Services\Booking\WizardDraft;
use Carbon\CarbonImmutable;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class WizardController extends Controller
{
    public function __construct(
        private readonly WizardDraft $drafts,
        private readonly ConfirmReservation $confirm,
        private readonly RentalCalendar $calendar,
        private readonly QuoteCalculator $quotes,
    ) {}

    public function vehicle(Request $request): Response
    {
        $this->drafts->renewIfUsed();

        if ($request->query('location') === 'airport') {
            $airport = Location::query()->where('slug', 'airport')->first();

            if ($airport instanceof Location) {
                $this->drafts->setLocation($airport->id);
            }
        }

        if ($request->filled('flight')) {
            $this->drafts->setFlight($request->string('flight')->toString());
        }

        $category = $request->string('category')->toString();
        $transmission = $request->string('transmission')->toString();
        $seats = $request->string('seats')->toString();
        $notice = session('wizard_notice');

        $vehicles = Vehicle::query()
            ->listed()
            ->when($category !== '', fn ($query) => $query->where('category', $category))
            ->when($transmission !== '', fn ($query) => $query->where('transmission', $transmission))
            ->when($seats !== '', fn ($query) => $query->where('seats', (int) $seats))
            ->orderBy('name')
            ->get()
            ->map(fn (Vehicle $vehicle) => VehiclePayload::from($vehicle))
            ->values();

        return Inertia::render('public/reserve/vehicle', [
            'vehicles' => $vehicles,
            'filters' => [
                'category' => $category,
                'transmission' => $transmission,
                'seats' => $seats,
            ],
            'categories' => Category::query()->orderBy('name')->pluck('name')->all(),
            'transmissions' => ['Automatic', 'Manual'],
            'seatOptions' => [4, 5, 7, 8, 9],
            'selectedId' => $this->drafts->read()->vehicleId,
            'notice' => is_string($notice) ? $notice : null,
        ]);
    }

    public function storeVehicle(SelectVehicleRequest $request): RedirectResponse
    {
        $this->drafts->selectVehicle($request->integer('vehicle_id'));

        return redirect()->route('reserve.details');
    }

    public function details(): Response|RedirectResponse
    {
        if ($redirect = $this->requireVehicle()) {
            return $redirect;
        }

        $draft = $this->drafts->read();

        return Inertia::render('public/reserve/details', [
            'trip' => $draft->fields(),
            'locations' => Location::query()->orderBy('name')->get(['id', 'name', 'slug']),
            'vehicle' => $this->vehicleName($draft),
            'ageBands' => ['21-24', '25-65', '66+'],
        ]);
    }

    public function storeDetails(StoreTripRequest $request): RedirectResponse
    {
        if ($redirect = $this->requireVehicle()) {
            return $redirect;
        }

        $pickup = $this->moment(
            $request->string('pickup_date')->toString(),
            $request->string('pickup_time')->toString(),
        );
        $return = $this->moment(
            $request->string('return_date')->toString(),
            $request->string('return_time')->toString(),
        );

        if (! $pickup instanceof CarbonImmutable || ! $return instanceof CarbonImmutable) {
            throw ValidationException::withMessages([
                'pickup_date' => 'Enter a pickup and a return.',
            ]);
        }

        try {
            $this->calendar->describe($pickup, $return, CarbonImmutable::now('Asia/Kuwait'));
        } catch (InvalidRentalWindow $exception) {
            throw $this->windowError($exception);
        }

        $flight = $request->string('flight_number')->toString();

        $this->drafts->saveTrip(
            locationId: $request->integer('location_id'),
            pickupAt: $pickup->format('Y-m-d H:i:s'),
            returnAt: $return->format('Y-m-d H:i:s'),
            driverName: $request->string('driver_name')->toString(),
            driverEmail: $request->string('driver_email')->toString(),
            driverMobile: $request->string('driver_mobile')->toString(),
            driverNationality: $request->string('driver_nationality')->toString(),
            ageBand: $request->string('age_band')->toString(),
            flightNumber: $flight === '' ? null : $flight,
        );

        return redirect()->route('reserve.extras');
    }

    public function extras(): Response|RedirectResponse
    {
        if ($redirect = $this->requireDriver()) {
            return $redirect;
        }

        $draft = $this->drafts->read();
        $airport = $this->isAirport($draft->locationId);

        return Inertia::render('public/reserve/extras', [
            'extras' => $this->extraChoices($airport),
            'selected' => $draft->extraIds,
            'quote' => $this->preview($draft),
            'vehicle' => $this->vehicleName($draft),
        ]);
    }

    public function storeExtras(StoreExtrasRequest $request): RedirectResponse
    {
        if ($redirect = $this->requireDriver()) {
            return $redirect;
        }

        $ids = $request->input('extra_ids', []);
        $extraIds = [];

        if (is_array($ids)) {
            foreach ($ids as $id) {
                if (is_int($id)) {
                    $extraIds[] = $id;
                } elseif (is_string($id) && ctype_digit($id)) {
                    $extraIds[] = (int) $id;
                }
            }
        }

        $this->drafts->saveExtras($extraIds);

        return redirect()->route('reserve.payment');
    }

    public function payment(): Response|RedirectResponse
    {
        if ($redirect = $this->requireDriver()) {
            return $redirect;
        }

        $draft = $this->drafts->read();

        return Inertia::render('public/reserve/payment', [
            'paymentMethod' => $draft->paymentMethod,
            'quote' => $this->preview($draft),
            'vehicle' => $this->vehicleName($draft),
        ]);
    }

    public function storePayment(StorePaymentRequest $request): RedirectResponse
    {
        if ($redirect = $this->requireDriver()) {
            return $redirect;
        }

        $this->drafts->savePayment($request->string('payment_method')->toString());

        return redirect()->route('reserve.review');
    }

    public function review(): Response|RedirectResponse
    {
        if ($redirect = $this->requirePayment()) {
            return $redirect;
        }

        $draft = $this->drafts->read();

        return Inertia::render('public/reserve/review', [
            'trip' => $draft->fields(),
            'location' => Location::query()->find($draft->locationId)?->name,
            'vehicle' => $this->vehicleName($draft),
            'quote' => $this->preview($draft),
            'paymentMethod' => $draft->paymentMethod,
        ]);
    }

    public function storeConfirm(Request $request): RedirectResponse
    {
        $draft = $this->drafts->read();
        $outcome = $this->confirm->confirm($draft, $this->drafts->confirmedAt(), (string) $request->ip());

        if ($outcome->failure === 'window') {
            throw $this->windowError(
                new InvalidRentalWindow($outcome->window ?? 'pickup_not_after_now'),
                route('reserve.details'),
            );
        }

        if ($outcome->failure === 'sold_out') {
            return redirect()
                ->route('reserve')
                ->with('wizard_notice', 'That car is already held for those dates. Your trip and driver are still here.');
        }

        if ($outcome->failure === 'cap') {
            return redirect()
                ->route('reserve')
                ->with('wizard_notice', 'This browser or network already made five reservations in the past hour.');
        }

        if ($outcome->failure === 'incomplete') {
            return redirect()->route(match ($outcome->step) {
                'details' => 'reserve.details',
                'payment' => 'reserve.payment',
                default => 'reserve',
            });
        }

        if ($outcome->reservation instanceof Reservation && $outcome->created) {
            $this->drafts->pushConfirmedAt(now()->getTimestamp());
            $this->drafts->rotate();
            $this->drafts->rememberConfirmation($outcome->reservation->id);
        } elseif ($outcome->reservation instanceof Reservation) {
            $this->drafts->rememberConfirmation($outcome->reservation->id);
        }

        return redirect()->route('reserve.confirmation');
    }

    public function confirmation(): Response
    {
        $id = $this->drafts->confirmationId();
        $reservation = $id === null
            ? null
            : Reservation::query()->with(['vehicle', 'location', 'lines'])->find($id);

        return Inertia::render('public/reserve/confirmation', [
            'reservation' => $reservation instanceof Reservation
                ? $this->confirmationPayload($reservation)
                : null,
        ]);
    }

    private function requireVehicle(): ?RedirectResponse
    {
        if ($this->drafts->read()->vehicleId === null) {
            return redirect()->route('reserve');
        }

        return null;
    }

    private function requireDriver(): ?RedirectResponse
    {
        if ($redirect = $this->requireVehicle()) {
            return $redirect;
        }

        if ($this->drafts->read()->driverEmail === null) {
            return redirect()->route('reserve.details');
        }

        return null;
    }

    private function requirePayment(): ?RedirectResponse
    {
        if ($redirect = $this->requireDriver()) {
            return $redirect;
        }

        if ($this->drafts->read()->paymentMethod === null) {
            return redirect()->route('reserve.payment');
        }

        return null;
    }

    private function moment(string $date, string $time): ?CarbonImmutable
    {
        $parsed = CarbonImmutable::createFromFormat('Y-m-d H:i', $date.' '.$time, 'Asia/Kuwait');

        return $parsed instanceof CarbonImmutable ? $parsed : null;
    }

    private function windowError(InvalidRentalWindow $exception, ?string $redirect = null): ValidationException
    {
        $messages = [
            'pickup_not_after_now' => 'Pickup has to be later than the current time in Kuwait.',
            'return_not_after_pickup' => 'Return has to be later than pickup.',
            'longer_than_30_days' => 'A rental can cover at most 30 days.',
        ];

        $error = ValidationException::withMessages([
            'pickup_date' => $messages[$exception->reason] ?? 'Those dates are not available.',
        ]);

        if ($redirect !== null) {
            $error->redirectTo($redirect);
        }

        return $error;
    }

    private function isAirport(?int $locationId): bool
    {
        return $locationId !== null && Location::query()
            ->whereKey($locationId)
            ->where('slug', 'airport')
            ->exists();
    }

    /**
     * @return list<array{id: int, code: string, name: string, daily_price: string}>
     */
    private function extraChoices(bool $airport): array
    {
        $choices = [];

        $extras = Extra::query()
            ->when(! $airport, fn ($query) => $query->where('requires_airport', false))
            ->orderBy('name')
            ->get();

        foreach ($extras as $extra) {
            $choices[] = [
                'id' => $extra->id,
                'code' => $extra->code,
                'name' => $extra->name,
                'daily_price' => Money::scale($extra->getRawOriginal('daily_price')),
            ];
        }

        return $choices;
    }

    /**
     * @return array{
     *     base: string,
     *     extras_total: string,
     *     vat: string,
     *     total: string,
     *     billed_days: int,
     *     lines: list<array{code: string, name: string, daily_price: string, line_total: string}>
     * }|null
     */
    private function preview(Draft $draft): ?array
    {
        if ($draft->vehicleId === null || $draft->locationId === null || $draft->pickupAt === null || $draft->returnAt === null) {
            return null;
        }

        $vehicle = Vehicle::query()->find($draft->vehicleId);

        if (! $vehicle instanceof Vehicle) {
            return null;
        }

        try {
            $window = $this->calendar->describe(
                CarbonImmutable::parse($draft->pickupAt, 'Asia/Kuwait'),
                CarbonImmutable::parse($draft->returnAt, 'Asia/Kuwait'),
                CarbonImmutable::now('Asia/Kuwait'),
            );
        } catch (InvalidRentalWindow $exception) {
            throw $this->windowError($exception, route('reserve.details'));
        }

        $rows = [];

        foreach (Extra::query()->whereIn('id', $draft->extraIds)->get() as $extra) {
            $rows[] = [
                'code' => $extra->code,
                'name' => $extra->name,
                'daily_price' => Money::scale($extra->getRawOriginal('daily_price')),
                'requires_airport' => (bool) $extra->requires_airport,
            ];
        }

        $quote = $this->quotes->quote(
            Money::scale($vehicle->getRawOriginal('daily_rate')),
            $window->billedDays,
            $rows,
            $this->isAirport($draft->locationId),
        );

        return $this->quotePayload($quote, $window->billedDays);
    }

    /**
     * @return array{
     *     base: string,
     *     extras_total: string,
     *     vat: string,
     *     total: string,
     *     billed_days: int,
     *     lines: list<array{code: string, name: string, daily_price: string, line_total: string}>
     * }
     */
    private function quotePayload(Quote $quote, int $billedDays): array
    {
        return [
            'base' => $quote->base,
            'extras_total' => $quote->extrasTotal,
            'vat' => $quote->vat,
            'total' => $quote->total,
            'billed_days' => $billedDays,
            'lines' => $quote->lines,
        ];
    }

    private function vehicleName(Draft $draft): ?string
    {
        if ($draft->vehicleId === null) {
            return null;
        }

        $name = Vehicle::query()->whereKey($draft->vehicleId)->value('name');

        return is_string($name) ? $name : null;
    }

    /**
     * @return array<string, mixed>
     */
    private function confirmationPayload(Reservation $reservation): array
    {
        return [
            'reference' => $reservation->reference,
            'total' => Money::scale($reservation->getRawOriginal('total')),
            'vat' => Money::scale($reservation->getRawOriginal('vat')),
            'daily_rate' => Money::scale($reservation->getRawOriginal('daily_rate')),
            'extras_total' => Money::scale($reservation->getRawOriginal('extras_total')),
            'billed_days' => $reservation->billed_days,
            'payment_method' => $reservation->payment_method,
            'driver_name' => $reservation->driver_name,
            'driver_email' => $reservation->driver_email,
            'driver_mobile' => $reservation->driver_mobile,
            'driver_nationality' => $reservation->driver_nationality,
            'age_band' => $reservation->age_band,
            'flight_number' => $reservation->flight_number,
            'vehicle' => $reservation->vehicle?->name,
            'location' => $reservation->location?->name,
            'pickup_at' => $this->momentLabel($reservation->getRawOriginal('pickup_at')),
            'return_at' => $this->momentLabel($reservation->getRawOriginal('return_at')),
            'lines' => $reservation->lines->map(fn (ReservationLine $line): array => [
                'name' => $line->name,
                'line_total' => Money::scale($line->getRawOriginal('line_total')),
            ])->values()->all(),
        ];
    }

    private function momentLabel(mixed $value): ?string
    {
        if (! is_string($value) || $value === '') {
            return null;
        }

        return CarbonImmutable::parse($value, 'Asia/Kuwait')->format('j M Y, H:i');
    }
}
