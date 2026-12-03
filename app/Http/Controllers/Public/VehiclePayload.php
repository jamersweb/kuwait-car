<?php

namespace App\Http\Controllers\Public;

use App\Models\Vehicle;
use Illuminate\Support\Facades\Storage;
use UnexpectedValueException;

class VehiclePayload
{
    /**
     * @return array{id: int, name: string, category: string, transmission: string, seats: int, fuel: string, subtitle: string, daily_rate: string, monthly_rate: string|null, photo: string|null}
     */
    public static function from(Vehicle $vehicle): array
    {
        return [
            'id' => $vehicle->id,
            'name' => $vehicle->name,
            'category' => $vehicle->category,
            'transmission' => $vehicle->transmission,
            'seats' => $vehicle->seats,
            'fuel' => $vehicle->fuel,
            'subtitle' => $vehicle->subtitle,
            'daily_rate' => self::rate($vehicle->getRawOriginal('daily_rate')),
            'monthly_rate' => self::rate($vehicle->getRawOriginal('monthly_rate'), true),
            'photo' => self::photo($vehicle->photo_path),
        ];
    }

    private static function photo(mixed $path): ?string
    {
        if (! is_string($path) || $path === '') {
            return null;
        }

        return Storage::disk('public')->url($path);
    }

    private static function rate(mixed $value, bool $nullable = false): ?string
    {
        if ($value === null) {
            if ($nullable) {
                return null;
            }

            throw new UnexpectedValueException('Rate is missing.');
        }

        if (is_int($value)) {
            return sprintf('%d.000', $value);
        }

        if (! is_string($value) || preg_match('/^(-?\d+)(?:\.(\d{1,3}))?$/', $value, $matches) !== 1) {
            throw new UnexpectedValueException('Rate is not a decimal string.');
        }

        $fraction = str_pad($matches[2] ?? '', 3, '0');

        return $matches[1].'.'.$fraction;
    }
}
