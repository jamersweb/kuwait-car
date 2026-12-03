<?php

namespace App\Http\Requests\Leads;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreMonthlyRequest extends FormRequest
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
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:255'],
            'mobile' => ['required', 'string', 'max:30'],
            'vehicle_id' => ['nullable', 'integer', 'exists:vehicles,id'],
            'start_month' => ['required', 'date_format:Y-m'],
            'term' => ['required', Rule::in([1, 3, 6, 12])],
            'message' => ['nullable', 'string', 'max:2000'],
        ];
    }
}
