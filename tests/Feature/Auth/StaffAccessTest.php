<?php

use Database\Seeders\StaffUserSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

test('a guest opening the staff home is redirected to login', function () {
    $this->get(route('dashboard'))->assertRedirect(route('login'));
});

test('registration, forgot-password, and verification urls are not available', function () {
    $this->get('/register')->assertNotFound();
    $this->get('/forgot-password')->assertNotFound();
    $this->get('/email/verify')->assertNotFound();
});

test('a seeded staff user can open the staff home', function () {
    config([
        'staff.name' => 'AI Rental Staff',
        'staff.email' => 'staff@ai-rental.test',
        'staff.password' => 'local-staff-password',
    ]);

    $this->seed(StaffUserSeeder::class);

    $this->post(route('login.store'), [
        'email' => 'staff@ai-rental.test',
        'password' => 'local-staff-password',
    ])->assertRedirect(route('dashboard', absolute: false));

    $this->get(route('dashboard'))->assertOk();
});

test('a guest can open a placeholder public home and the shell does not offer a locale switch', function () {
    $response = $this->get(route('home'));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page->component('public/home'));

    $html = $response->getContent();

    expect($html)
        ->not->toContain('locale-switch')
        ->and($html)->not->toContain('name="locale"')
        ->and($html)->not->toContain('wa.me');
});
