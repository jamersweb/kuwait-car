<?php

namespace Database\Factories;

use App\Models\Location;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Location>
 */
class LocationFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => 'Kuwait City Flagship',
            'slug' => 'flagship',
        ];
    }

    public function airport(): static
    {
        return $this->state(fn () => [
            'name' => 'Kuwait International Airport',
            'slug' => 'airport',
        ]);
    }
}
