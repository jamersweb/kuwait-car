<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class AirportController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('public/airport');
    }
}
