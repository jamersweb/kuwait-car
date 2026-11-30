<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::inertia('/', 'public/home')->name('home');

foreach ([
    'cars' => ['Cars', '/cars'],
    'monthly' => ['Monthly Rental', '/monthly-rental'],
    'corporate' => ['Corporate & Fleet', '/corporate'],
    'airport' => ['Airport Pickup', '/airport-pickup'],
    'about' => ['About', '/about'],
    'contact' => ['Contact', '/contact'],
] as $name => [$title, $uri]) {
    Route::get($uri, fn () => Inertia::render('public/section', [
        'title' => $title,
    ]))->name($name);
}

Route::get('/reserve', fn () => Inertia::render('public/section', [
    'title' => 'Reserve Your Vehicle',
]))->name('reserve');

Route::middleware(['auth'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
