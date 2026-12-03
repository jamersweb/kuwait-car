<?php

namespace App\Http\Controllers\Leads;

use App\Http\Controllers\Controller;
use App\Http\Requests\Leads\StoreNewsletterRequest;
use App\Models\Newsletter;
use Illuminate\Http\RedirectResponse;

class NewsletterController extends Controller
{
    public function __invoke(StoreNewsletterRequest $request): RedirectResponse
    {
        $email = strtolower(trim($request->string('email')->toString()));

        Newsletter::query()->updateOrCreate(['email' => $email]);

        return back()->with('acknowledgement', [
            'form' => 'newsletter',
            'message' => 'You are on the list.',
        ]);
    }
}
