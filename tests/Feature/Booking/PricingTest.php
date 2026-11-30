<?php

use App\Models\Reservation;
use App\Models\Vehicle;
use App\Services\Booking\InvalidRentalWindow;
use App\Services\Booking\QuoteCalculator;
use App\Services\Booking\RentalCalendar;
use Carbon\CarbonImmutable;
use Database\Seeders\CatalogSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function kuwait(string $moment): CarbonImmutable
{
    return CarbonImmutable::parse($moment, 'Asia/Kuwait');
}

test('an overnight pickup bills one day and holds only the pickup date', function () {
    $window = app(RentalCalendar::class)->describe(
        kuwait('2026-12-01 18:00'),
        kuwait('2026-12-02 10:00'),
        kuwait('2026-11-30 12:00'),
    );

    expect($window->billedDays)->toBe(1)
        ->and($window->heldDates)->toBe(['2026-12-01']);
});

test('a same-day rental bills one day and holds that date', function () {
    $window = app(RentalCalendar::class)->describe(
        kuwait('2026-12-03 09:00'),
        kuwait('2026-12-03 18:00'),
        kuwait('2026-11-30 12:00'),
    );

    expect($window->billedDays)->toBe(1)
        ->and($window->heldDates)->toBe(['2026-12-03']);
});

test('a return 31 days after pickup is rejected', function () {
    expect(fn () => app(RentalCalendar::class)->describe(
        kuwait('2026-12-01 10:00'),
        kuwait('2027-01-01 10:00'),
        kuwait('2026-11-30 12:00'),
    ))->toThrow(InvalidRentalWindow::class, 'longer_than_30_days');
});

test('a pickup at or before now and a return at or before pickup are rejected', function () {
    $now = kuwait('2026-11-30 12:00');

    expect(fn () => app(RentalCalendar::class)->describe(
        $now,
        kuwait('2026-12-01 12:00'),
        $now,
    ))->toThrow(InvalidRentalWindow::class, 'pickup_not_after_now');

    expect(fn () => app(RentalCalendar::class)->describe(
        kuwait('2026-12-02 18:00'),
        kuwait('2026-12-02 18:00'),
        $now,
    ))->toThrow(InvalidRentalWindow::class, 'return_not_after_pickup');
});

test('three days at 65 plus cdw at 4 and vat 0 equals 207 and a later rate edit leaves the snapshot', function () {
    $quote = app(QuoteCalculator::class)->quote('65.000', 3, [
        ['code' => 'cdw', 'name' => 'CDW', 'daily_price' => '4.000', 'requires_airport' => false],
    ], false);

    expect($quote->vat)->toBe('0.000')
        ->and($quote->total)->toBe('207.000')
        ->and($quote->lines)->toHaveCount(1);

    $reservation = Reservation::factory()->create([
        'daily_rate' => '65.000',
        'extras_total' => '12.000',
        'vat' => '0.000',
        'total' => $quote->total,
    ]);

    $reservation->vehicle->update(['daily_rate' => '90.000']);

    expect($reservation->refresh()->total)->toBe('207.000');
});

test('airport handover is priced only when pickup is the airport', function () {
    $extras = [
        ['code' => 'cdw', 'name' => 'CDW', 'daily_price' => '4.000', 'requires_airport' => false],
        ['code' => 'airport_handover', 'name' => 'Airport handover', 'daily_price' => '3.000', 'requires_airport' => true],
    ];

    $city = app(QuoteCalculator::class)->quote('65.000', 3, $extras, false);
    $airport = app(QuoteCalculator::class)->quote('65.000', 3, $extras, true);

    expect($city->total)->toBe('207.000')
        ->and(collect($city->lines)->pluck('code'))->not->toContain('airport_handover')
        ->and($airport->total)->toBe('216.000')
        ->and(collect($airport->lines)->pluck('code'))->toContain('airport_handover');
});

test('child seat money keeps three decimal places', function () {
    $quote = app(QuoteCalculator::class)->quote('10.000', 1, [
        ['code' => 'child_seat', 'name' => 'Child seat', 'daily_price' => '1.500', 'requires_airport' => false],
    ], false);

    expect($quote->extrasTotal)->toBe('1.500')
        ->and($quote->total)->toBe('11.500');
});

test('the seeded catalog stores the screen models as distinct cars', function () {
    $this->seed(CatalogSeeder::class);

    $named = Vehicle::query()
        ->whereIn('name', [
            'Lexus LX600 F-Sport',
            'Toyota Land Cruiser 300 VXR',
            'Nissan Patrol V8 Platinum',
        ])
        ->get();

    expect($named)->toHaveCount(3)
        ->and($named->pluck('subtitle')->unique())->toHaveCount(3)
        ->and($named->pluck('seats')->unique()->count())->toBeGreaterThan(1);

    expect(Vehicle::query()->where('name', 'Ford Mustang GT')->value('monthly_rate'))->toBeNull();
});
