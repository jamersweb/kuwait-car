<?php

use App\Models\Extra;
use App\Models\Location;
use App\Models\Reservation;
use App\Models\Vehicle;
use Carbon\CarbonImmutable;
use Database\Seeders\CatalogSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Illuminate\Testing\TestResponse;
use Inertia\Testing\AssertableInertia as Assert;
use Pest\Support\HigherOrderTapProxy;
use Tests\TestCase;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->seed(CatalogSeeder::class);
    $this->withoutVite();
    Cache::flush();
});

test('the vehicle step hides quantity zero and filters the fleet', function () {
    Vehicle::factory()->create([
        'name' => 'Hidden Quantity',
        'quantity' => 0,
    ]);

    $guest = new Guest;

    $guest->call('GET', route('reserve'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('public/reserve/vehicle')
            ->where('vehicles', fn ($vehicles) => collect($vehicles)->pluck('name')->doesntContain('Hidden Quantity'))
        );

    $guest->call('GET', route('reserve', ['transmission' => 'Manual']))
        ->assertInertia(fn (Assert $page) => $page->where('vehicles', []));
});

test('airport pickup starts with the airport and an optional flight', function () {
    $guest = new Guest;
    $airport = Location::query()->where('slug', 'airport')->firstOrFail();

    $guest->call('GET', route('reserve', ['location' => 'airport', 'flight' => 'KU123']));
    $guest->choose(lexus());

    $guest->call('GET', route('reserve.details'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('trip.location_id', $airport->id)
            ->where('trip.flight_number', 'KU123')
            ->where('vehicle', 'Lexus LX600 F-Sport')
        );
});

test('three days at 65 plus cdw stores 207 and ignores a client total', function () {
    $guest = new Guest;
    $guest->choose(lexus());
    $guest->trip()->assertRedirect(route('reserve.extras'));

    $guest->call('GET', route('reserve.extras'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('extras', fn ($extras) => collect($extras)->pluck('code')->doesntContain('airport_handover'))
        );

    $guest->extras([cdw()->id, handover()->id]);
    $guest->pay();

    $confirm = $guest->call('POST', route('reserve.confirm'), [
        'total' => '1.000',
        'daily_rate' => '0.001',
    ]);

    $confirm->assertRedirect(route('reserve.confirmation'));
    expect($confirm->headers->get('Location'))
        ->not->toContain('AIR-KW')
        ->and(Reservation::query()->count())->toBe(1);

    $reservation = Reservation::query()->firstOrFail();

    expect($reservation->total)->toBe('207.000')
        ->and($reservation->vat)->toBe('0.000')
        ->and($reservation->payment_method)->toBe('pay_at_handover')
        ->and($reservation->reference)->toMatch('/^AIR-KW-\d{5}$/')
        ->and($reservation->lines->pluck('code')->all())->toBe(['cdw']);

    $guest->call('GET', route('reserve.confirmation'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('public/reserve/confirmation')
            ->where('reservation.total', '207.000')
            ->where('reservation.driver_email', 'amina@example.com')
            ->where('reservation.reference', $reservation->reference)
        );
});

test('the only unit cannot be booked twice on the same day', function () {
    $mustang = Vehicle::query()->where('name', 'Ford Mustang GT')->firstOrFail();
    $day = CarbonImmutable::now('Asia/Kuwait')->addDays(2)->toDateString();
    $first = new Guest;
    $first->choose($mustang);
    $first->trip([
        'pickup_date' => $day,
        'pickup_time' => '09:00',
        'return_date' => $day,
        'return_time' => '18:00',
        'driver_email' => 'first@example.com',
    ])->assertRedirect(route('reserve.extras'));
    $first->extras();
    $first->pay();
    $first->call('POST', route('reserve.confirm'))->assertRedirect(route('reserve.confirmation'));

    $second = new Guest;
    $second->choose($mustang);
    $second->trip([
        'pickup_date' => $day,
        'pickup_time' => '09:00',
        'return_date' => $day,
        'return_time' => '18:00',
        'driver_email' => 'second@example.com',
    ]);
    $second->extras();
    $second->pay();
    $second->call('POST', route('reserve.confirm'))->assertRedirect(route('reserve'));

    expect(Reservation::query()->count())->toBe(1)
        ->and(Reservation::query()->value('driver_email'))->toBe('first@example.com');

    $second->call('GET', route('reserve'))
        ->assertInertia(fn (Assert $page) => $page->where('notice', 'That car is already held for those dates. Your trip and driver are still here.'));

    $second->call('GET', route('reserve.details'))
        ->assertInertia(fn (Assert $page) => $page->where('trip.driver_email', 'second@example.com'));
});

test('the same wizard token creates one reservation', function () {
    $guest = new Guest;
    $guest->choose(lexus());
    $guest->trip();
    $guest->extras([cdw()->id]);
    $guest->pay();
    $guest->call('POST', route('reserve.confirm'))->assertRedirect(route('reserve.confirmation'));
    $guest->call('POST', route('reserve.confirm'))->assertRedirect(route('reserve.confirmation'));

    expect(Reservation::query()->count())->toBe(1);
});

test('the sixth reservation from the same network within an hour is refused', function () {
    $car = lexus();
    $car->update(['quantity' => 10]);
    $guest = new Guest;
    $guest->choose($car);
    $guest->trip();
    $guest->extras([cdw()->id]);
    $guest->pay();

    for ($number = 1; $number <= 5; $number++) {
        if ($number > 1) {
            $guest->call('GET', route('reserve'));
        }

        $guest->call('POST', route('reserve.confirm'))->assertRedirect(route('reserve.confirmation'));
    }

    $guest->call('GET', route('reserve'));
    $guest->call('POST', route('reserve.confirm'))->assertRedirect(route('reserve'));

    expect(Reservation::query()->count())->toBe(5);

    $guest->call('GET', route('reserve'))
        ->assertInertia(fn (Assert $page) => $page->where('notice', 'This browser or network already made five reservations in the past hour.'));
});

test('a confirmation stays in the browser that confirmed', function () {
    $guest = new Guest;
    $guest->choose(lexus());
    $beforeDetails = $guest->value;
    $guest->trip();
    $guest->extras([cdw()->id]);
    $guest->pay();
    $guest->call('POST', route('reserve.confirm'));

    $reservation = Reservation::query()->firstOrFail();

    $guest->call('GET', route('reserve.confirmation'))
        ->assertInertia(fn (Assert $page) => $page->where('reservation.reference', $reservation->reference));

    $guest->value = $beforeDetails;
    $guest->call('GET', route('reserve.confirmation'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->where('reservation', null))
        ->assertDontSee($reservation->driver_email)
        ->assertDontSee('207.000');

    $other = new Guest;
    $other->call('GET', '/reserve/confirmation?id='.$reservation->id.'&reference='.$reservation->reference)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->where('reservation', null))
        ->assertDontSee($reservation->driver_email)
        ->assertDontSee('207.000');
});

test('a missing email, a past pickup, and a 31 day span insert nothing', function () {
    $guest = new Guest;
    $guest->choose(lexus());

    $missing = tripPayload();
    unset($missing['driver_email']);
    $guest->call('POST', route('reserve.details.store'), $missing, route('reserve.details'))
        ->assertRedirect(route('reserve.details'));
    $guest->call('GET', route('reserve.details'))
        ->assertInertia(fn (Assert $page) => $page->has('errors.driver_email'));

    $past = tripPayload();
    $past['pickup_date'] = '2020-01-02';
    $past['return_date'] = '2020-01-03';
    $guest->call('POST', route('reserve.details.store'), $past, route('reserve.details'))
        ->assertRedirect(route('reserve.details'));
    $guest->call('GET', route('reserve.details'))
        ->assertInertia(fn (Assert $page) => $page->has('errors.pickup_date'));

    $start = CarbonImmutable::now('Asia/Kuwait')->addDays(4);
    $long = tripPayload();
    $long['pickup_date'] = $start->toDateString();
    $long['return_date'] = $start->addDays(31)->toDateString();
    $guest->call('POST', route('reserve.details.store'), $long, route('reserve.details'))
        ->assertRedirect(route('reserve.details'));
    $guest->call('GET', route('reserve.details'))
        ->assertInertia(fn (Assert $page) => $page->has('errors.pickup_date'));

    expect(Reservation::query()->count())->toBe(0);
});

test('changing the car keeps the driver and drops an airport extra that does not apply', function () {
    $guest = new Guest;
    $guest->choose(lexus());
    $guest->trip();
    $guest->extras([cdw()->id, handover()->id]);
    $guest->choose(Vehicle::query()->where('name', 'Toyota Camry')->firstOrFail());

    $guest->call('GET', route('reserve.details'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('vehicle', 'Toyota Camry')
            ->where('trip.driver_email', 'amina@example.com')
        );

    $guest->call('GET', route('reserve.extras'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('selected', fn ($ids) => collect($ids)->doesntContain(handover()->id) && collect($ids)->contains(cdw()->id))
        );
});

function lexus(): Vehicle
{
    return Vehicle::query()->where('name', 'Lexus LX600 F-Sport')->firstOrFail();
}

function cdw(): Extra
{
    return Extra::query()->where('code', 'cdw')->firstOrFail();
}

function handover(): Extra
{
    return Extra::query()->where('code', 'airport_handover')->firstOrFail();
}

/**
 * @param  array<string, mixed>  $overrides
 * @return array<string, mixed>
 */
function tripPayload(array $overrides = []): array
{
    $pickup = CarbonImmutable::now('Asia/Kuwait')->addDays(10)->setTime(10, 0);
    $return = $pickup->addDays(3);

    return array_merge([
        'location_id' => Location::query()->where('slug', 'flagship')->firstOrFail()->id,
        'pickup_date' => $pickup->toDateString(),
        'pickup_time' => '10:00',
        'return_date' => $return->toDateString(),
        'return_time' => '10:00',
        'driver_name' => 'Amina Hassan',
        'driver_email' => 'amina@example.com',
        'driver_mobile' => '+96550001111',
        'driver_nationality' => 'Kuwait',
        'age_band' => '25-65',
        'flight_number' => '',
    ], $overrides);
}

final class Guest
{
    public ?string $value = null;

    /**
     * @param  array<string, mixed>  $data
     */
    public function call(string $method, string $uri, array $data = [], ?string $from = null): TestResponse
    {
        $case = $this->case();
        $this->apply($case);

        if ($from !== null) {
            $case->from($from);
        }

        $response = strtoupper($method) === 'GET'
            ? $case->get($uri)
            : $case->post($uri, $data);

        $this->capture($response);

        return $response;
    }

    public function choose(Vehicle $vehicle): TestResponse
    {
        return $this->call('POST', route('reserve.vehicle'), [
            'vehicle_id' => $vehicle->id,
        ]);
    }

    /**
     * @param  array<string, mixed>  $overrides
     */
    public function trip(array $overrides = []): TestResponse
    {
        return $this->call('POST', route('reserve.details.store'), tripPayload($overrides), route('reserve.details'));
    }

    /**
     * @param  list<int>  $extraIds
     */
    public function extras(array $extraIds = []): TestResponse
    {
        return $this->call('POST', route('reserve.extras.store'), [
            'extra_ids' => $extraIds,
        ]);
    }

    public function pay(): TestResponse
    {
        return $this->call('POST', route('reserve.payment.store'), [
            'payment_method' => 'pay_at_handover',
        ]);
    }

    private function case(): TestCase
    {
        $case = test();

        if ($case instanceof HigherOrderTapProxy) {
            $case = $case->target;
        }

        if (! $case instanceof TestCase) {
            throw new RuntimeException('The guest browser is not inside a test.');
        }

        return $case;
    }

    private function apply(TestCase $case): void
    {
        $name = (string) config('session.cookie');
        $property = new ReflectionProperty($case, 'unencryptedCookies');
        /** @var array<string, string> $cookies */
        $cookies = $property->getValue($case);

        if ($this->value === null) {
            unset($cookies[$name]);
        } else {
            $cookies[$name] = $this->value;
        }

        $property->setValue($case, $cookies);
    }

    private function capture(TestResponse $response): void
    {
        $name = (string) config('session.cookie');

        foreach ($response->headers->getCookies() as $cookie) {
            if ($cookie->getName() === $name) {
                $this->value = $cookie->getValue();
            }
        }
    }
}
