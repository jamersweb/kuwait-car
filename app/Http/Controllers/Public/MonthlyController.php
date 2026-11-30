<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Vehicle;
use Inertia\Inertia;
use Inertia\Response;

class MonthlyController extends Controller
{
    public function __invoke(): Response
    {
        $vehicles = Vehicle::query()
            ->listed()
            ->whereNotNull('monthly_rate')
            ->orderBy('name')
            ->get()
            ->map(fn (Vehicle $vehicle) => VehiclePayload::from($vehicle))
            ->values();

        return Inertia::render('public/monthly', [
            'vehicles' => $vehicles,
        ]);
    }
}
