<?php

namespace App\Http\Controllers\Leads;

use App\Http\Controllers\Controller;
use App\Http\Requests\Leads\StoreQuoteRequest;
use App\Models\QuoteRequest;
use Illuminate\Http\RedirectResponse;

class QuoteController extends Controller
{
    public function __invoke(StoreQuoteRequest $request): RedirectResponse
    {
        QuoteRequest::query()->create([
            'company' => $request->string('company')->toString(),
            'contact_name' => $request->string('contact_name')->toString(),
            'phone' => $request->string('phone')->toString(),
            'email' => $request->string('email')->toString(),
            'fleet_size' => $request->integer('fleet_size'),
            'vehicle_type' => $request->string('vehicle_type')->toString(),
            'message' => $request->string('message')->toString() ?: null,
        ]);

        return back()->with('acknowledgement', [
            'form' => 'quote',
            'message' => 'The desk has the quote. No car was held.',
        ]);
    }
}
