<?php

namespace Database\Factories;

use App\Models\Extra;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Extra>
 */
class ExtraFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => 'CDW',
            'code' => 'cdw',
            'daily_price' => '4.000',
            'requires_airport' => false,
        ];
    }
}
