<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Vehicle;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CarsController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $category = $request->string('category')->toString();
        $transmission = $request->string('transmission')->toString();
        $seats = $request->string('seats')->toString();

        $vehicles = Vehicle::query()
            ->listed()
            ->when($category !== '', fn ($query) => $query->where('category', $category))
            ->when($transmission !== '', fn ($query) => $query->where('transmission', $transmission))
            ->when($seats !== '', fn ($query) => $query->where('seats', (int) $seats))
            ->orderBy('name')
            ->get()
            ->map(fn (Vehicle $vehicle) => VehiclePayload::from($vehicle))
            ->values();

        return Inertia::render('public/cars', [
            'vehicles' => $vehicles,
            'filters' => [
                'category' => $category,
                'transmission' => $transmission,
                'seats' => $seats,
            ],
            'categories' => Category::query()->orderBy('name')->pluck('name')->all(),
            'transmissions' => ['Automatic', 'Manual'],
            'seatOptions' => [4, 5, 7, 8, 9],
        ]);
    }
}
