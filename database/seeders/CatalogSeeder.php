<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Extra;
use App\Models\Location;
use App\Models\Vehicle;
use Illuminate\Database\Seeder;

class CatalogSeeder extends Seeder
{
    public function run(): void
    {
        Location::query()->updateOrCreate(
            ['slug' => 'airport'],
            ['name' => 'Kuwait International Airport'],
        );
        Location::query()->updateOrCreate(
            ['slug' => 'flagship'],
            ['name' => 'Kuwait City Flagship'],
        );

        foreach (['Economy', 'Sedan', 'SUV', 'Luxury', 'Sports', 'Pickup', 'Van'] as $category) {
            Category::query()->updateOrCreate(['name' => $category]);
        }

        $extras = [
            ['code' => 'cdw', 'name' => 'CDW', 'daily_price' => '4.000', 'requires_airport' => false],
            ['code' => 'additional_driver', 'name' => 'Additional driver', 'daily_price' => '2.000', 'requires_airport' => false],
            ['code' => 'child_seat', 'name' => 'Child seat', 'daily_price' => '1.500', 'requires_airport' => false],
            ['code' => 'airport_handover', 'name' => 'Airport handover', 'daily_price' => '3.000', 'requires_airport' => true],
            ['code' => 'wifi', 'name' => 'WiFi', 'daily_price' => '2.000', 'requires_airport' => false],
            ['code' => 'unlimited_km', 'name' => 'Unlimited kilometres', 'daily_price' => '3.500', 'requires_airport' => false],
        ];

        foreach ($extras as $extra) {
            Extra::query()->updateOrCreate(['code' => $extra['code']], $extra);
        }

        $vehicles = [
            ['name' => 'Lexus LX600 F-Sport', 'category' => 'Luxury', 'transmission' => 'Automatic', 'seats' => 7, 'fuel' => 'Petrol', 'subtitle' => 'F-Sport', 'daily_rate' => '65.000', 'monthly_rate' => '1650.000', 'quantity' => 2],
            ['name' => 'Toyota Land Cruiser 300 VXR', 'category' => 'SUV', 'transmission' => 'Automatic', 'seats' => 7, 'fuel' => 'Petrol', 'subtitle' => 'VXR', 'daily_rate' => '55.000', 'monthly_rate' => '1400.000', 'quantity' => 3],
            ['name' => 'Nissan Patrol V8 Platinum', 'category' => 'SUV', 'transmission' => 'Automatic', 'seats' => 8, 'fuel' => 'Petrol', 'subtitle' => 'Platinum', 'daily_rate' => '48.000', 'monthly_rate' => '1250.000', 'quantity' => 2],
            ['name' => 'Toyota Camry', 'category' => 'Sedan', 'transmission' => 'Automatic', 'seats' => 5, 'fuel' => 'Petrol', 'subtitle' => '2.5 GLE', 'daily_rate' => '14.000', 'monthly_rate' => '320.000', 'quantity' => 4],
            ['name' => 'Nissan Sunny', 'category' => 'Economy', 'transmission' => 'Automatic', 'seats' => 5, 'fuel' => 'Petrol', 'subtitle' => '1.5 S', 'daily_rate' => '8.000', 'monthly_rate' => '180.000', 'quantity' => 6],
            ['name' => 'Ford Mustang GT', 'category' => 'Sports', 'transmission' => 'Automatic', 'seats' => 4, 'fuel' => 'Petrol', 'subtitle' => '5.0 GT', 'daily_rate' => '42.000', 'monthly_rate' => null, 'quantity' => 1],
            ['name' => 'Toyota Hilux', 'category' => 'Pickup', 'transmission' => 'Automatic', 'seats' => 5, 'fuel' => 'Diesel', 'subtitle' => 'Double cab', 'daily_rate' => '18.000', 'monthly_rate' => '420.000', 'quantity' => 2],
            ['name' => 'Hyundai Staria', 'category' => 'Van', 'transmission' => 'Automatic', 'seats' => 9, 'fuel' => 'Diesel', 'subtitle' => '9-seat', 'daily_rate' => '28.000', 'monthly_rate' => '680.000', 'quantity' => 2],
            ['name' => 'Kia K5', 'category' => 'Sedan', 'transmission' => 'Automatic', 'seats' => 5, 'fuel' => 'Petrol', 'subtitle' => 'GT-Line', 'daily_rate' => '16.000', 'monthly_rate' => '360.000', 'quantity' => 2],
        ];

        foreach ($vehicles as $vehicle) {
            Vehicle::query()->updateOrCreate(['name' => $vehicle['name']], $vehicle);
        }
    }
}
