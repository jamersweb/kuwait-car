<?php

namespace Database\Factories;

use App\Models\Vehicle;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Vehicle>
 */
class VehicleFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => fake()->unique()->words(3, true),
            'category' => 'SUV',
            'transmission' => 'Automatic',
            'seats' => 5,
            'fuel' => 'Petrol',
            'subtitle' => 'Daily hire',
            'daily_rate' => '65.000',
            'monthly_rate' => null,
            'quantity' => 1,
            'photo_path' => null,
        ];
    }
}
