<?php

use App\Models\Reservation;
use App\Models\Vehicle;
use App\Services\Booking\Occupancy;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('one confirmed booking blocks an overlapping second confirm and frees the return date', function () {
    $vehicle = Vehicle::factory()->create(['quantity' => 1]);

    Reservation::factory()->create([
        'vehicle_id' => $vehicle->id,
        'pickup_at' => '2026-12-01 18:00:00',
        'return_at' => '2026-12-03 10:00:00',
        'pickup_on' => '2026-12-01',
        'return_on' => '2026-12-03',
        'hold_until' => '2026-12-03',
        'billed_days' => 2,
        'status' => 'confirmed',
    ]);

    $occupancy = app(Occupancy::class);

    expect($occupancy->isAvailable($vehicle, ['2026-12-02']))->toBeFalse()
        ->and($occupancy->isAvailable($vehicle, ['2026-12-03']))->toBeTrue();
});

test('a cancelled booking does not count toward occupancy', function () {
    $vehicle = Vehicle::factory()->create(['quantity' => 1]);

    Reservation::factory()->create([
        'vehicle_id' => $vehicle->id,
        'pickup_on' => '2026-12-03',
        'return_on' => '2026-12-03',
        'hold_until' => '2026-12-04',
        'billed_days' => 1,
        'status' => 'cancelled',
    ]);

    expect(app(Occupancy::class)->isAvailable($vehicle, ['2026-12-03']))->toBeTrue();
});

test('same-day confirmed booking holds that date', function () {
    $vehicle = Vehicle::factory()->create(['quantity' => 1]);

    Reservation::factory()->create([
        'vehicle_id' => $vehicle->id,
        'pickup_at' => '2026-12-03 09:00:00',
        'return_at' => '2026-12-03 18:00:00',
        'pickup_on' => '2026-12-03',
        'return_on' => '2026-12-03',
        'hold_until' => '2026-12-04',
        'billed_days' => 1,
        'status' => 'confirmed',
    ]);

    expect(app(Occupancy::class)->isAvailable($vehicle, ['2026-12-03']))->toBeFalse()
        ->and(app(Occupancy::class)->isAvailable($vehicle, ['2026-12-04']))->toBeTrue();
});
