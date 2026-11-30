<?php

use App\Models\Vehicle;
use Database\Seeders\CatalogSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->seed(CatalogSeeder::class);
});

test('each public page is open to a guest', function (string $route, string $component) {
    $this->get(route($route))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component($component));
})->with([
    ['home', 'public/home'],
    ['cars', 'public/cars'],
    ['monthly', 'public/monthly'],
    ['corporate', 'public/corporate'],
    ['airport', 'public/airport'],
    ['about', 'public/about'],
    ['contact', 'public/contact'],
]);

test('a car with quantity zero is absent from cars and a car without a monthly rate is absent from monthly', function () {
    Vehicle::factory()->create([
        'name' => 'Hidden Quantity',
        'quantity' => 0,
        'monthly_rate' => '100.000',
    ]);

    $this->get(route('cars'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('public/cars')
            ->where('vehicles', fn ($vehicles) => collect($vehicles)->pluck('name')->doesntContain('Hidden Quantity'))
        );

    $this->get(route('monthly'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('public/monthly')
            ->where('vehicles', fn ($vehicles) => collect($vehicles)->pluck('name')->doesntContain('Ford Mustang GT'))
            ->where('vehicles', fn ($vehicles) => collect($vehicles)->pluck('name')->contains('Lexus LX600 F-Sport'))
        );
});

test('a transmission with no seeded car shows the empty state', function () {
    $this->get(route('cars', ['transmission' => 'Manual']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('public/cars')
            ->has('vehicles', 0)
            ->where('filters.transmission', 'Manual')
        );
});

test('the contact page publishes both phone numbers and no whatsapp link', function () {
    $response = $this->get(route('contact'));

    $response->assertInertia(fn (Assert $page) => $page
        ->component('public/contact')
        ->where('phones.0.href', 'tel:+96522008899')
        ->where('phones.1.href', 'tel:+96598887766')
    );

    expect($response->getContent())->not->toContain('wa.me');
});
