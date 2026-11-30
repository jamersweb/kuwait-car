<?php

namespace Database\Factories;

use App\Models\Location;
use App\Models\Reservation;
use App\Models\Vehicle;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Reservation>
 */
class ReservationFactory extends Factory
{
    public function definition(): array
    {
        return [
            'vehicle_id' => Vehicle::factory(),
            'location_id' => Location::factory(),
            'pickup_at' => '2026-12-08 10:00:00',
            'return_at' => '2026-12-11 10:00:00',
            'pickup_on' => '2026-12-08',
            'return_on' => '2026-12-11',
            'hold_until' => '2026-12-11',
            'billed_days' => 3,
            'daily_rate' => '65.000',
            'extras_total' => '12.000',
            'vat' => '0.000',
            'total' => '207.000',
            'payment_method' => 'pay_at_handover',
            'reference' => null,
            'wizard_token' => null,
            'status' => 'confirmed',
            'driver_name' => 'Amina Hassan',
            'driver_email' => 'amina@example.com',
            'driver_mobile' => '+96550000000',
            'driver_nationality' => 'Kuwait',
            'age_band' => '25-65',
            'flight_number' => null,
        ];
    }
}
