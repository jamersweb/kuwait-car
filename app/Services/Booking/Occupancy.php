<?php

namespace App\Services\Booking;

use App\Models\Reservation;
use App\Models\Vehicle;

class Occupancy
{
    /**
     * @param  list<string>  $heldDates
     */
    public function isAvailable(Vehicle $vehicle, array $heldDates): bool
    {
        foreach ($heldDates as $date) {
            if ($this->confirmedOn($vehicle, $date) >= $vehicle->quantity) {
                return false;
            }
        }

        return $vehicle->quantity > 0 && $heldDates !== [];
    }

    public function confirmedOn(Vehicle $vehicle, string $date): int
    {
        return Reservation::query()
            ->where('vehicle_id', $vehicle->id)
            ->where('status', 'confirmed')
            ->whereDate('pickup_on', '<=', $date)
            ->whereDate('hold_until', '>', $date)
            ->count();
    }

    /**
     * Peak confirmed overlap on the dates a future booking would hold.
     *
     * @param  list<string>  $heldDates
     */
    public function peak(Vehicle $vehicle, array $heldDates): int
    {
        $peak = 0;

        foreach ($heldDates as $date) {
            $peak = max($peak, $this->confirmedOn($vehicle, $date));
        }

        return $peak;
    }

    /**
     * Lowest quantity that still covers confirmed bookings from today onward.
     */
    public function futureFloor(Vehicle $vehicle): int
    {
        $today = now('Asia/Kuwait')->toDateString();
        $peak = 0;

        $reservations = Reservation::query()
            ->where('vehicle_id', $vehicle->id)
            ->where('status', 'confirmed')
            ->whereDate('hold_until', '>', $today)
            ->get();

        foreach ($reservations as $reservation) {
            $pickup = substr((string) $reservation->getRawOriginal('pickup_on'), 0, 10);
            $date = $pickup > $today ? $pickup : $today;
            $peak = max($peak, $this->confirmedOn($vehicle, $date));
        }

        return $peak;
    }
}
