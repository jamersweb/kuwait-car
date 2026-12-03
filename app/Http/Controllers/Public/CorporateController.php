<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Vehicle;
use Inertia\Inertia;
use Inertia\Response;

class CorporateController extends Controller
{
    public function __invoke(): Response
    {
        $vehicles = Vehicle::query()
            ->listed()
            ->orderBy('name')
            ->get()
            ->map(fn (Vehicle $vehicle) => VehiclePayload::from($vehicle))
            ->values();

        return Inertia::render('public/corporate', [
            'vehicles' => $vehicles,
            'categories' => Category::query()->orderBy('name')->pluck('name')->all(),
        ]);
    }
}
