<?php

namespace App\Http\Requests\Booking;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreTripRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'location_id' => ['required', 'integer', 'exists:locations,id'],
            'pickup_date' => ['required', 'date_format:Y-m-d'],
            'pickup_time' => ['required', 'date_format:H:i'],
            'return_date' => ['required', 'date_format:Y-m-d'],
            'return_time' => ['required', 'date_format:H:i'],
            'driver_name' => ['required', 'string', 'max:120'],
            'driver_email' => ['required', 'email', 'max:255'],
            'driver_mobile' => ['required', 'string', 'max:30'],
            'driver_nationality' => ['required', 'string', 'max:80'],
            'age_band' => ['required', Rule::in(['21-24', '25-65', '66+'])],
            'flight_number' => ['nullable', 'string', 'max:40'],
        ];
    }
}
