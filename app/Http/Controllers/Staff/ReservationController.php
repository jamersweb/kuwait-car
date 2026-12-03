<?php

namespace App\Http\Controllers\Staff;

use App\Models\Reservation;
use App\Models\ReservationLine;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ReservationController extends StaffController
{
    public function index(): Response
    {
        return Inertia::render('staff/reservations', [
            'reservations' => Reservation::query()
                ->with(['vehicle:id,name', 'location:id,name'])
                ->latest('id')
                ->get()
                ->map(fn (Reservation $reservation): array => $this->summary($reservation))
                ->all(),
        ]);
    }

    public function show(Reservation $reservation): Response
    {
        $reservation->load(['vehicle:id,name', 'location:id,name', 'lines']);

        return Inertia::render('staff/reservation', [
            'reservation' => [
                ...$this->summary($reservation),
                'driver_email' => $reservation->driver_email,
                'driver_mobile' => $reservation->driver_mobile,
                'driver_nationality' => $reservation->driver_nationality,
                'age_band' => $reservation->age_band,
                'flight_number' => $reservation->flight_number,
                'payment_method' => $reservation->payment_method,
                'daily_rate' => (string) $reservation->daily_rate,
                'extras_total' => (string) $reservation->extras_total,
                'vat' => (string) $reservation->vat,
                'billed_days' => $reservation->billed_days,
                'lines' => $reservation->lines->map(fn (ReservationLine $line): array => [
                    'name' => $line->name,
                    'line_total' => (string) $line->line_total,
                ])->all(),
            ],
        ]);
    }

    public function cancel(Reservation $reservation): RedirectResponse
    {
        if ($reservation->status === 'confirmed') {
            $reservation->update(['status' => 'cancelled']);
        }

        return redirect()->route('staff.reservations.show', $reservation);
    }

    /**
     * @return array<string, mixed>
     */
    private function summary(Reservation $reservation): array
    {
        return [
            'id' => $reservation->id,
            'reference' => $reservation->reference,
            'status' => $reservation->status,
            'vehicle' => $reservation->vehicle?->name,
            'location' => $reservation->location?->name,
            'driver_name' => $reservation->driver_name,
            'pickup_on' => substr((string) $reservation->getRawOriginal('pickup_on'), 0, 10),
            'return_on' => substr((string) $reservation->getRawOriginal('return_on'), 0, 10),
            'total' => (string) $reservation->total,
        ];
    }
}
