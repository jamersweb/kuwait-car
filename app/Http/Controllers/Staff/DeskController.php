<?php

namespace App\Http\Controllers\Staff;

use App\Models\ContactMessage;
use App\Models\MonthlyRequest;
use App\Models\Newsletter;
use App\Models\QuoteRequest;
use App\Models\Reservation;
use App\Models\Vehicle;
use Inertia\Inertia;
use Inertia\Response;

class DeskController extends StaffController
{
    public function __invoke(): Response
    {
        return Inertia::render('dashboard', [
            'counts' => [
                ['label' => 'Cars', 'count' => Vehicle::query()->count(), 'href' => '/staff/cars'],
                ['label' => 'Reservations', 'count' => Reservation::query()->count(), 'href' => '/staff/reservations'],
                ['label' => 'Monthly requests', 'count' => MonthlyRequest::query()->count(), 'href' => '/staff/monthly'],
                ['label' => 'Quotes', 'count' => QuoteRequest::query()->count(), 'href' => '/staff/quotes'],
                ['label' => 'Messages', 'count' => ContactMessage::query()->count(), 'href' => '/staff/contact'],
                ['label' => 'Newsletter', 'count' => Newsletter::query()->count(), 'href' => '/staff/newsletter'],
            ],
            'reservations' => Reservation::query()
                ->with('vehicle:id,name')
                ->latest('id')
                ->limit(5)
                ->get()
                ->map(fn (Reservation $reservation): array => [
                    'id' => $reservation->id,
                    'reference' => $reservation->reference,
                    'vehicle' => $reservation->vehicle?->name,
                    'status' => $reservation->status,
                    'total' => (string) $reservation->total,
                ])
                ->all(),
        ]);
    }
}
