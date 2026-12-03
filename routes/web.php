<?php

use App\Http\Controllers\Booking\WizardController;
use App\Http\Controllers\Leads\ContactMessageController;
use App\Http\Controllers\Leads\MonthlyRequestController;
use App\Http\Controllers\Leads\NewsletterController;
use App\Http\Controllers\Leads\QuoteController;
use App\Http\Controllers\Public\AboutController;
use App\Http\Controllers\Public\AirportController;
use App\Http\Controllers\Public\CarsController;
use App\Http\Controllers\Public\ContactController;
use App\Http\Controllers\Public\CorporateController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\MonthlyController;
use App\Http\Controllers\Staff\CategoryController;
use App\Http\Controllers\Staff\DeskController;
use App\Http\Controllers\Staff\ExtraController;
use App\Http\Controllers\Staff\ReservationController;
use App\Http\Controllers\Staff\SubmissionController;
use App\Http\Controllers\Staff\VehicleController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');
Route::get('/cars', CarsController::class)->name('cars');
Route::get('/monthly-rental', MonthlyController::class)->name('monthly');
Route::get('/corporate', CorporateController::class)->name('corporate');
Route::get('/airport-pickup', AirportController::class)->name('airport');
Route::get('/about', AboutController::class)->name('about');
Route::get('/contact', ContactController::class)->name('contact');

Route::get('/reserve', [WizardController::class, 'vehicle'])->name('reserve');
Route::post('/reserve/vehicle', [WizardController::class, 'storeVehicle'])->name('reserve.vehicle');
Route::get('/reserve/details', [WizardController::class, 'details'])->name('reserve.details');
Route::post('/reserve/details', [WizardController::class, 'storeDetails'])->name('reserve.details.store');
Route::get('/reserve/extras', [WizardController::class, 'extras'])->name('reserve.extras');
Route::post('/reserve/extras', [WizardController::class, 'storeExtras'])->name('reserve.extras.store');
Route::get('/reserve/payment', [WizardController::class, 'payment'])->name('reserve.payment');
Route::post('/reserve/payment', [WizardController::class, 'storePayment'])->name('reserve.payment.store');
Route::get('/reserve/review', [WizardController::class, 'review'])->name('reserve.review');
Route::post('/reserve/confirm', [WizardController::class, 'storeConfirm'])->name('reserve.confirm');
Route::get('/reserve/confirmation', [WizardController::class, 'confirmation'])->name('reserve.confirmation');

Route::post('/monthly-rental', MonthlyRequestController::class)->name('monthly.store');
Route::post('/corporate', QuoteController::class)->name('quotes.store');
Route::post('/contact', ContactMessageController::class)->name('contact.store');
Route::post('/newsletter', NewsletterController::class)->name('newsletter.store');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', DeskController::class)->name('dashboard');

    Route::get('staff/cars', [VehicleController::class, 'index'])->name('staff.cars');
    Route::get('staff/cars/create', [VehicleController::class, 'create'])->name('staff.cars.create');
    Route::post('staff/cars', [VehicleController::class, 'store'])->name('staff.cars.store');
    Route::get('staff/cars/{vehicle}/edit', [VehicleController::class, 'edit'])->name('staff.cars.edit');
    Route::put('staff/cars/{vehicle}', [VehicleController::class, 'update'])->name('staff.cars.update');
    Route::delete('staff/cars/{vehicle}', [VehicleController::class, 'destroy'])->name('staff.cars.destroy');

    Route::get('staff/categories', [CategoryController::class, 'index'])->name('staff.categories');
    Route::post('staff/categories', [CategoryController::class, 'store'])->name('staff.categories.store');
    Route::delete('staff/categories/{category}', [CategoryController::class, 'destroy'])->name('staff.categories.destroy');

    Route::get('staff/extras', [ExtraController::class, 'index'])->name('staff.extras');
    Route::put('staff/extras/{extra}', [ExtraController::class, 'update'])->name('staff.extras.update');

    Route::get('staff/reservations', [ReservationController::class, 'index'])->name('staff.reservations');
    Route::get('staff/reservations/{reservation}', [ReservationController::class, 'show'])->name('staff.reservations.show');
    Route::post('staff/reservations/{reservation}/cancel', [ReservationController::class, 'cancel'])->name('staff.reservations.cancel');

    Route::get('staff/monthly', [SubmissionController::class, 'monthly'])->name('staff.monthly');
    Route::get('staff/quotes', [SubmissionController::class, 'quotes'])->name('staff.quotes');
    Route::get('staff/contact', [SubmissionController::class, 'contact'])->name('staff.contact');
    Route::get('staff/newsletter', [SubmissionController::class, 'newsletter'])->name('staff.newsletter');
});

require __DIR__.'/settings.php';
