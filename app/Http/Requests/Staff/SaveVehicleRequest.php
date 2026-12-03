<?php

namespace App\Http\Requests\Staff;

use App\Models\Vehicle;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveVehicleRequest extends FormRequest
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
        $vehicle = $this->route('vehicle');

        return [
            'name' => [
                'required',
                'string',
                'max:120',
                Rule::unique('vehicles', 'name')->ignore($vehicle instanceof Vehicle ? $vehicle->id : null),
            ],
            'category' => ['required', 'string', 'exists:categories,name'],
            'transmission' => ['required', Rule::in(['Automatic', 'Manual'])],
            'seats' => ['required', 'integer', 'min:1', 'max:16'],
            'fuel' => ['required', 'string', 'max:40'],
            'subtitle' => ['required', 'string', 'max:80'],
            'daily_rate' => ['required', 'regex:/^\d+(\.\d{1,3})?$/'],
            'monthly_rate' => ['nullable', 'regex:/^\d+(\.\d{1,3})?$/'],
            'quantity' => ['required', 'integer', 'min:0'],
            'photo' => ['nullable', 'file', 'max:5120'],
        ];
    }
}
