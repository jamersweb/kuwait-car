<?php

namespace App\Http\Controllers\Staff;

use App\Http\Requests\Staff\SaveVehicleRequest;
use App\Models\Category;
use App\Models\Vehicle;
use App\Services\Booking\Money;
use App\Services\Booking\Occupancy;
use App\Services\Catalog\VehiclePhoto;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class VehicleController extends StaffController
{
    public function __construct(private readonly Occupancy $occupancy, private readonly VehiclePhoto $photos) {}

    public function index(): Response
    {
        return Inertia::render('staff/cars', [
            'vehicles' => Vehicle::query()->orderBy('name')->get()->map(fn (Vehicle $vehicle): array => $this->row($vehicle))->all(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('staff/vehicle-form', [
            'vehicle' => null,
            'categories' => $this->categories(),
            'floor' => 0,
        ]);
    }

    public function store(SaveVehicleRequest $request): RedirectResponse
    {
        $photoPath = null;

        if ($request->hasFile('photo')) {
            $photo = $request->file('photo');

            if ($photo !== null) {
                $photoPath = $this->photos->store($photo);
            }
        }

        Vehicle::query()->create([
            ...$this->attributes($request),
            'photo_path' => $photoPath,
        ]);

        return redirect()->route('staff.cars');
    }

    public function edit(Vehicle $vehicle): Response
    {
        return Inertia::render('staff/vehicle-form', [
            'vehicle' => $this->row($vehicle),
            'categories' => $this->categories(),
            'floor' => $this->occupancy->futureFloor($vehicle),
        ]);
    }

    public function update(SaveVehicleRequest $request, Vehicle $vehicle): RedirectResponse
    {
        $quantity = $request->integer('quantity');
        $floor = $this->occupancy->futureFloor($vehicle);

        if ($quantity < $floor) {
            throw ValidationException::withMessages([
                'quantity' => 'Quantity cannot go below '.$floor.'. That many are already booked.',
            ]);
        }

        $photoPath = null;

        if ($request->hasFile('photo')) {
            $photo = $request->file('photo');

            if ($photo !== null) {
                $photoPath = $this->photos->store($photo);
            }
        }

        $previous = $vehicle->photo_path;
        $vehicle->update([
            ...$this->attributes($request),
            ...($photoPath !== null ? ['photo_path' => $photoPath] : []),
        ]);

        if ($photoPath !== null) {
            $this->deletePhoto($previous);
        }

        return redirect()->route('staff.cars');
    }

    public function destroy(Vehicle $vehicle): RedirectResponse
    {
        if ($vehicle->reservations()->exists()) {
            throw ValidationException::withMessages([
                'vehicle' => 'This car has reservations, so it stays on file. Set the quantity to 0 to hide it.',
            ]);
        }

        $this->deletePhoto($vehicle->photo_path);
        $vehicle->delete();

        return redirect()->route('staff.cars');
    }

    /**
     * @return array<string, mixed>
     */
    private function attributes(SaveVehicleRequest $request): array
    {
        $monthly = $request->string('monthly_rate')->toString();

        return [
            'name' => $request->string('name')->toString(),
            'category' => $request->string('category')->toString(),
            'transmission' => $request->string('transmission')->toString(),
            'seats' => $request->integer('seats'),
            'fuel' => $request->string('fuel')->toString(),
            'subtitle' => $request->string('subtitle')->toString(),
            'daily_rate' => Money::scale($request->string('daily_rate')->toString()),
            'monthly_rate' => $monthly === '' ? null : Money::scale($monthly),
            'quantity' => $request->integer('quantity'),
        ];
    }

    /**
     * @return list<string>
     */
    private function categories(): array
    {
        $names = [];

        foreach (Category::query()->orderBy('name')->pluck('name') as $name) {
            if (is_string($name)) {
                $names[] = $name;
            }
        }

        return $names;
    }

    /**
     * @return array<string, mixed>
     */
    private function row(Vehicle $vehicle): array
    {
        $monthly = $vehicle->getRawOriginal('monthly_rate');

        return [
            'id' => $vehicle->id,
            'name' => $vehicle->name,
            'category' => $vehicle->category,
            'transmission' => $vehicle->transmission,
            'seats' => $vehicle->seats,
            'fuel' => $vehicle->fuel,
            'subtitle' => $vehicle->subtitle,
            'daily_rate' => Money::scale($vehicle->getRawOriginal('daily_rate')),
            'monthly_rate' => $monthly === null || $monthly === '' ? null : Money::scale($monthly),
            'quantity' => $vehicle->quantity,
            'photo_url' => is_string($vehicle->photo_path) && $vehicle->photo_path !== ''
                ? Storage::disk('public')->url($vehicle->photo_path)
                : null,
        ];
    }

    private function deletePhoto(mixed $path): void
    {
        if (is_string($path) && $path !== '') {
            Storage::disk('public')->delete($path);
        }
    }
}
