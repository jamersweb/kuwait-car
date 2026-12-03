<?php

use App\Models\Category;
use App\Models\ContactMessage;
use App\Models\Extra;
use App\Models\Location;
use App\Models\MonthlyRequest;
use App\Models\Newsletter;
use App\Models\QuoteRequest;
use App\Models\Reservation;
use App\Models\User;
use App\Models\Vehicle;
use App\Services\Booking\ConfirmReservation;
use App\Services\Booking\Draft;
use Carbon\CarbonImmutable;
use Database\Seeders\CatalogSeeder;
use Database\Seeders\StaffUserSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    config([
        'staff.name' => 'AI Rental Staff',
        'staff.email' => 'staff@ai-rental.test',
        'staff.password' => 'local-staff-password',
    ]);

    $this->seed(CatalogSeeder::class);
    $this->seed(StaffUserSeeder::class);
    $this->withoutVite();
});

test('a guest cannot update a car or open a reservation', function () {
    $vehicle = Vehicle::query()->firstOrFail();
    $reservation = Reservation::factory()->create([
        'vehicle_id' => $vehicle->id,
        'location_id' => flagshipId(),
        'driver_email' => 'amina@example.com',
        'total' => '207.000',
    ]);

    $this->put(route('staff.cars.update', $vehicle), carPayload($vehicle, ['quantity' => 1]))
        ->assertRedirect(route('login'));

    $page = $this->get(route('staff.reservations.show', $reservation));

    $page->assertRedirect(route('login'));
    expect($page->getContent())
        ->not->toContain('amina@example.com')
        ->and($page->getContent())->not->toContain('207.000');
});

test('an svg upload is rejected and the public disk stays empty', function () {
    Storage::fake('public');
    $vehicle = Vehicle::query()->firstOrFail();

    $this->actingAs(staffUser())
        ->put(route('staff.cars.update', $vehicle), carPayload($vehicle, [
            'photo' => UploadedFile::fake()->createWithContent('mark.svg', '<svg xmlns="http://www.w3.org/2000/svg"></svg>'),
        ]))
        ->assertSessionHasErrors('photo');

    expect(Storage::disk('public')->allFiles())->toBe([])
        ->and($vehicle->fresh()->photo_path)->toBeNull();
});

test('quantity cannot drop below future overlapping bookings and totals stay put', function () {
    $vehicle = Vehicle::query()->where('name', 'Lexus LX600 F-Sport')->firstOrFail();

    Reservation::factory()->count(2)->create([
        'vehicle_id' => $vehicle->id,
        'location_id' => flagshipId(),
        'pickup_on' => '2026-12-10',
        'return_on' => '2026-12-13',
        'hold_until' => '2026-12-13',
        'pickup_at' => '2026-12-10 10:00:00',
        'return_at' => '2026-12-13 10:00:00',
        'total' => '207.000',
        'daily_rate' => '65.000',
    ]);

    $this->actingAs(staffUser())
        ->from(route('staff.cars.edit', $vehicle))
        ->put(route('staff.cars.update', $vehicle), carPayload($vehicle, [
            'quantity' => 1,
            'daily_rate' => '80.000',
        ]))
        ->assertSessionHasErrors('quantity');

    expect($vehicle->fresh()->quantity)->toBe(2)
        ->and($vehicle->fresh()->daily_rate)->toBe('65.000')
        ->and(Reservation::query()->pluck('total')->all())->toBe(['207.000', '207.000']);
});

test('quantity zero hides a car that only has a past reservation', function () {
    $vehicle = Vehicle::query()->where('name', 'Toyota Camry')->firstOrFail();
    $reservation = Reservation::factory()->create([
        'vehicle_id' => $vehicle->id,
        'location_id' => flagshipId(),
        'pickup_on' => '2026-11-01',
        'return_on' => '2026-11-04',
        'hold_until' => '2026-11-04',
        'pickup_at' => '2026-11-01 10:00:00',
        'return_at' => '2026-11-04 10:00:00',
        'status' => 'confirmed',
    ]);

    $this->actingAs(staffUser())
        ->put(route('staff.cars.update', $vehicle), carPayload($vehicle, ['quantity' => 0]))
        ->assertRedirect(route('staff.cars'));

    $this->get(route('cars'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('vehicles', fn ($vehicles) => collect($vehicles)->pluck('name')->doesntContain('Toyota Camry'))
        );

    expect($reservation->fresh()->status)->toBe('confirmed');
});

test('cancelling a reservation frees the dates for a new booking', function () {
    $mustang = Vehicle::query()->where('name', 'Ford Mustang GT')->firstOrFail();
    $day = CarbonImmutable::now('Asia/Kuwait')->addDays(4)->toDateString();
    $next = CarbonImmutable::parse($day)->addDay()->toDateString();
    $reservation = Reservation::factory()->create([
        'vehicle_id' => $mustang->id,
        'location_id' => Location::query()->where('slug', 'flagship')->firstOrFail()->id,
        'pickup_on' => $day,
        'return_on' => $next,
        'hold_until' => $next,
        'pickup_at' => $day.' 10:00:00',
        'return_at' => $next.' 10:00:00',
        'billed_days' => 1,
        'status' => 'confirmed',
    ]);

    $this->actingAs(staffUser())
        ->post(route('staff.reservations.cancel', $reservation))
        ->assertRedirect(route('staff.reservations.show', $reservation));

    expect($reservation->fresh()->status)->toBe('cancelled');

    $outcome = app(ConfirmReservation::class)->confirm(new Draft(
        token: (string) Str::uuid(),
        vehicleId: $mustang->id,
        locationId: Location::query()->where('slug', 'flagship')->firstOrFail()->id,
        pickupAt: $day.' 10:00:00',
        returnAt: $next.' 10:00:00',
        driverName: 'Noura Saleh',
        driverEmail: 'noura@example.com',
        driverMobile: '+96550004444',
        driverNationality: 'Kuwait',
        ageBand: '25-65',
        flightNumber: null,
        extraIds: [],
        paymentMethod: 'pay_at_handover',
    ), [], '127.0.0.1');

    expect($outcome->created)->toBeTrue()
        ->and($outcome->failure)->toBeNull();
});

test('staff can add and remove a category and a car that has no reservations', function () {
    $this->actingAs(staffUser())
        ->post(route('staff.categories.store'), ['name' => 'Electric'])
        ->assertRedirect(route('staff.categories'));

    $suv = Category::query()->where('name', 'SUV')->firstOrFail();

    $this->actingAs(staffUser())
        ->from(route('staff.categories'))
        ->delete(route('staff.categories.destroy', $suv))
        ->assertSessionHasErrors('category');

    $electric = Category::query()->where('name', 'Electric')->firstOrFail();

    $this->actingAs(staffUser())
        ->delete(route('staff.categories.destroy', $electric))
        ->assertRedirect(route('staff.categories'));

    expect(Category::query()->where('name', 'Electric')->exists())->toBeFalse();

    $this->actingAs(staffUser())
        ->post(route('staff.categories.store'), ['name' => 'Electric']);

    $this->actingAs(staffUser())
        ->post(route('staff.cars.store'), [
            'name' => 'Kia EV6',
            'category' => 'Electric',
            'transmission' => 'Automatic',
            'seats' => 5,
            'fuel' => 'Electric',
            'subtitle' => 'GT-Line',
            'daily_rate' => '35',
            'monthly_rate' => '',
            'quantity' => 2,
        ])
        ->assertRedirect(route('staff.cars'));

    $created = Vehicle::query()->where('name', 'Kia EV6')->firstOrFail();

    $this->actingAs(staffUser())
        ->delete(route('staff.cars.destroy', $created))
        ->assertRedirect(route('staff.cars'));

    expect(Vehicle::query()->where('name', 'Kia EV6')->exists())->toBeFalse();

    $booked = Vehicle::query()->where('name', 'Toyota Camry')->firstOrFail();
    Reservation::factory()->create([
        'vehicle_id' => $booked->id,
        'location_id' => flagshipId(),
    ]);

    $this->actingAs(staffUser())
        ->from(route('staff.cars'))
        ->delete(route('staff.cars.destroy', $booked))
        ->assertSessionHasErrors('vehicle');

    expect(Vehicle::query()->whereKey($booked->id)->exists())->toBeTrue();
});

test('a rate change leaves the stored reservation total in place', function () {
    $vehicle = Vehicle::query()->where('name', 'Nissan Sunny')->firstOrFail();
    $reservation = Reservation::factory()->create([
        'vehicle_id' => $vehicle->id,
        'location_id' => flagshipId(),
        'pickup_on' => '2026-11-01',
        'return_on' => '2026-11-04',
        'hold_until' => '2026-11-04',
        'pickup_at' => '2026-11-01 10:00:00',
        'return_at' => '2026-11-04 10:00:00',
        'daily_rate' => '8.000',
        'total' => '24.000',
    ]);

    $this->actingAs(staffUser())
        ->put(route('staff.cars.update', $vehicle), carPayload($vehicle, ['daily_rate' => '11.500']))
        ->assertRedirect(route('staff.cars'));

    expect($vehicle->fresh()->daily_rate)->toBe('11.500')
        ->and($reservation->fresh()->daily_rate)->toBe('8.000')
        ->and($reservation->fresh()->total)->toBe('24.000');
});

test('staff lists show the newest submission first', function () {
    MonthlyRequest::query()->create([
        'name' => 'Older monthly',
        'email' => 'older-month@example.com',
        'mobile' => '+9651',
        'start_month' => '2027-01',
        'term' => 1,
    ]);
    MonthlyRequest::query()->create([
        'name' => 'Newer monthly',
        'email' => 'newer-month@example.com',
        'mobile' => '+9652',
        'start_month' => '2027-02',
        'term' => 3,
    ]);

    QuoteRequest::query()->create([
        'company' => 'Older Co',
        'contact_name' => 'A',
        'phone' => '+9653',
        'email' => 'older-quote@example.com',
        'fleet_size' => 1,
        'vehicle_type' => 'SUV',
    ]);
    QuoteRequest::query()->create([
        'company' => 'Newer Co',
        'contact_name' => 'B',
        'phone' => '+9654',
        'email' => 'newer-quote@example.com',
        'fleet_size' => 2,
        'vehicle_type' => 'Van',
    ]);

    ContactMessage::query()->create([
        'name' => 'Older',
        'email' => 'older-contact@example.com',
        'mobile' => '+9655',
        'subject' => 'Older subject',
        'message' => 'First',
    ]);
    ContactMessage::query()->create([
        'name' => 'Newer',
        'email' => 'newer-contact@example.com',
        'mobile' => '+9656',
        'subject' => 'Newer subject',
        'message' => 'Second',
    ]);

    Newsletter::query()->create(['email' => 'older-news@example.com']);
    Newsletter::query()->create(['email' => 'newer-news@example.com']);

    $staff = staffUser();

    $this->actingAs($staff)->get(route('staff.monthly'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->where('rows.0.heading', 'Newer monthly'));

    $this->actingAs($staff)->get(route('staff.quotes'))
        ->assertInertia(fn (Assert $page) => $page->where('rows.0.heading', 'Newer Co'));

    $this->actingAs($staff)->get(route('staff.contact'))
        ->assertInertia(fn (Assert $page) => $page->where('rows.0.heading', 'Newer subject'));

    $this->actingAs($staff)->get(route('staff.newsletter'))
        ->assertInertia(fn (Assert $page) => $page->where('rows.0.heading', 'newer-news@example.com'));
});

test('staff can change an extra price without adding a reply action', function () {
    $extra = Extra::query()->where('code', 'cdw')->firstOrFail();

    $this->actingAs(staffUser())
        ->put(route('staff.extras.update', $extra), [
            'name' => 'Collision damage waiver',
            'daily_price' => '4.500',
        ])
        ->assertRedirect(route('staff.extras'));

    expect($extra->fresh()->daily_price)->toBe('4.500');

    $this->actingAs(staffUser())->get(route('staff.contact'))
        ->assertOk()
        ->assertDontSee('Reply');
});

/**
 * @param  array<string, mixed>  $overrides
 * @return array<string, mixed>
 */
function carPayload(Vehicle $vehicle, array $overrides = []): array
{
    return [
        'name' => $vehicle->name,
        'category' => $vehicle->category,
        'transmission' => $vehicle->transmission,
        'seats' => $vehicle->seats,
        'fuel' => $vehicle->fuel,
        'subtitle' => $vehicle->subtitle,
        'daily_rate' => $vehicle->getRawOriginal('daily_rate'),
        'monthly_rate' => $vehicle->getRawOriginal('monthly_rate') ?? '',
        'quantity' => $vehicle->quantity,
        ...$overrides,
    ];
}

function staffUser(): User
{
    return User::query()->where('email', 'staff@ai-rental.test')->firstOrFail();
}

function flagshipId(): int
{
    return Location::query()->where('slug', 'flagship')->firstOrFail()->id;
}
