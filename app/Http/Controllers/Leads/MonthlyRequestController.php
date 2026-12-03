<?php

namespace App\Http\Controllers\Leads;

use App\Http\Controllers\Controller;
use App\Http\Requests\Leads\StoreMonthlyRequest;
use App\Models\MonthlyRequest;
use Illuminate\Http\RedirectResponse;

class MonthlyRequestController extends Controller
{
    public function __invoke(StoreMonthlyRequest $request): RedirectResponse
    {
        MonthlyRequest::query()->create([
            'name' => $request->string('name')->toString(),
            'email' => $request->string('email')->toString(),
            'mobile' => $request->string('mobile')->toString(),
            'vehicle_id' => $request->filled('vehicle_id') ? $request->integer('vehicle_id') : null,
            'start_month' => $request->string('start_month')->toString(),
            'term' => $request->integer('term'),
            'message' => $request->string('message')->toString() ?: null,
        ]);

        return back()->with('acknowledgement', [
            'form' => 'monthly',
            'message' => 'The desk has the monthly request. No car was held.',
        ]);
    }
}
