<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('public/contact', [
            'phones' => [
                ['label' => 'Kuwait 24/7', 'display' => '+965 2200 8899', 'href' => 'tel:+96522008899'],
                ['label' => 'VIP WhatsApp', 'display' => '+965 9888 7766', 'href' => 'tel:+96598887766'],
            ],
            'emails' => [
                ['label' => 'Info', 'address' => 'info@airentals.com'],
                ['label' => 'Reservations', 'address' => 'reservations@airentals.com'],
            ],
        ]);
    }
}
