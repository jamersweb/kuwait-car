<?php

use App\Models\ContactMessage;
use App\Models\MonthlyRequest;
use App\Models\Newsletter;
use App\Models\QuoteRequest;
use App\Models\Reservation;
use App\Models\Vehicle;
use Database\Seeders\CatalogSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->seed(CatalogSeeder::class);
    $this->withoutVite();
    Mail::fake();
});

test('a monthly request is stored without holding a car', function () {
    $vehicle = Vehicle::query()->where('name', 'Lexus LX600 F-Sport')->firstOrFail();

    $response = $this->from(route('monthly'))->post(route('monthly.store'), [
        'name' => 'Hana Ali',
        'email' => 'hana@example.com',
        'mobile' => '+96550001111',
        'vehicle_id' => $vehicle->id,
        'start_month' => '2027-01',
        'term' => 6,
        'message' => 'Airport pickup if possible.',
    ]);

    $response->assertRedirect(route('monthly'))
        ->assertSessionHas('acknowledgement.form', 'monthly')
        ->assertSessionHas('acknowledgement.message', 'The desk has the monthly request. No car was held.');

    expect(MonthlyRequest::query()->count())->toBe(1)
        ->and(Reservation::query()->count())->toBe(0)
        ->and(MonthlyRequest::query()->firstOrFail()->term)->toBe(6);

    Mail::assertNothingSent();
});

test('a quote without a company is rejected and a complete quote is stored', function () {
    $this->from(route('corporate'))->post(route('quotes.store'), [
        'contact_name' => 'Omar',
        'phone' => '+96550002222',
        'email' => 'omar@example.com',
        'fleet_size' => 3,
        'vehicle_type' => 'SUV',
    ])->assertSessionHasErrors('company');

    expect(QuoteRequest::query()->count())->toBe(0);

    $this->from(route('corporate'))->post(route('quotes.store'), [
        'company' => 'North Field Co',
        'contact_name' => 'Omar',
        'phone' => '+96550002222',
        'email' => 'omar@example.com',
        'fleet_size' => 3,
        'vehicle_type' => 'SUV',
    ])->assertRedirect(route('corporate'))
        ->assertSessionHas('acknowledgement.form', 'quote');

    expect(QuoteRequest::query()->count())->toBe(1);
    Mail::assertNothingSent();
});

test('a contact message without a message is rejected and a complete message is stored', function () {
    $this->from(route('contact'))->post(route('contact.store'), [
        'name' => 'Laila',
        'email' => 'laila@example.com',
        'mobile' => '+96550003333',
        'subject' => 'Airport',
    ])->assertSessionHasErrors('message');

    expect(ContactMessage::query()->count())->toBe(0);

    $this->from(route('contact'))->post(route('contact.store'), [
        'name' => 'Laila',
        'email' => 'laila@example.com',
        'mobile' => '+96550003333',
        'subject' => 'Airport',
        'message' => 'What time can you meet the flight?',
    ])->assertRedirect(route('contact'))
        ->assertSessionHas('acknowledgement.form', 'contact');

    expect(ContactMessage::query()->count())->toBe(1);
    Mail::assertNothingSent();
});

test('the same newsletter email is stored once and both replies acknowledge it', function () {
    $first = $this->from(route('home'))->post(route('newsletter.store'), [
        'email' => 'A@Example.com',
    ]);
    $second = $this->from(route('home'))->post(route('newsletter.store'), [
        'email' => 'a@example.com',
    ]);

    $first->assertSessionHas('acknowledgement.message', 'You are on the list.');
    $second->assertSessionHas('acknowledgement.message', 'You are on the list.');

    expect(Newsletter::query()->count())->toBe(1)
        ->and(Newsletter::query()->firstOrFail()->email)->toBe('a@example.com');

    Mail::assertNothingSent();
});

test('the monthly page shows the acknowledgement after the form is stored', function () {
    $this->followingRedirects()->from(route('monthly'))->post(route('monthly.store'), [
        'name' => 'Hana Ali',
        'email' => 'hana@example.com',
        'mobile' => '+96550001111',
        'start_month' => '2027-01',
        'term' => 1,
    ])->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('public/monthly')
        ->where('acknowledgement.message', 'The desk has the monthly request. No car was held.')
    );
});
