<?php

namespace App\Http\Controllers\Staff;

use App\Http\Requests\Staff\SaveExtraRequest;
use App\Models\Extra;
use App\Services\Booking\Money;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ExtraController extends StaffController
{
    public function index(): Response
    {
        return Inertia::render('staff/extras', [
            'extras' => Extra::query()->orderBy('name')->get()->map(fn (Extra $extra): array => [
                'id' => $extra->id,
                'name' => $extra->name,
                'code' => $extra->code,
                'daily_price' => Money::scale($extra->getRawOriginal('daily_price')),
                'requires_airport' => $extra->requires_airport,
            ])->all(),
        ]);
    }

    public function update(SaveExtraRequest $request, Extra $extra): RedirectResponse
    {
        $extra->update([
            'name' => $request->string('name')->toString(),
            'daily_price' => Money::scale($request->string('daily_price')->toString()),
        ]);

        return redirect()->route('staff.extras');
    }
}
