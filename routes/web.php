<?php

use App\Http\Controllers\Public\AboutController;
use App\Http\Controllers\Public\AirportController;
use App\Http\Controllers\Public\CarsController;
use App\Http\Controllers\Public\ContactController;
use App\Http\Controllers\Public\CorporateController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\MonthlyController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', HomeController::class)->name('home');
Route::get('/cars', CarsController::class)->name('cars');
Route::get('/monthly-rental', MonthlyController::class)->name('monthly');
Route::get('/corporate', CorporateController::class)->name('corporate');
Route::get('/airport-pickup', AirportController::class)->name('airport');
Route::get('/about', AboutController::class)->name('about');
Route::get('/contact', ContactController::class)->name('contact');

Route::get('/reserve', fn () => Inertia::render('public/section', [
    'title' => 'Reserve Your Vehicle',
]))->name('reserve');

Route::middleware(['auth'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
