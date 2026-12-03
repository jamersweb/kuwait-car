<?php

namespace App\Http\Controllers\Staff;

use App\Models\ContactMessage;
use App\Models\MonthlyRequest;
use App\Models\Newsletter;
use App\Models\QuoteRequest;
use Inertia\Inertia;
use Inertia\Response;

class SubmissionController extends StaffController
{
    public function monthly(): Response
    {
        return Inertia::render('staff/submissions', [
            'title' => 'Monthly requests',
            'rows' => MonthlyRequest::query()->with('vehicle:id,name')->latest('id')->get()->map(fn (MonthlyRequest $request): array => [
                'id' => $request->id,
                'heading' => $request->name,
                'detail' => $request->email.' · '.$request->term.' months from '.$request->start_month.($request->vehicle ? ' · '.$request->vehicle->name : ''),
                'body' => $request->message,
            ])->all(),
        ]);
    }

    public function quotes(): Response
    {
        return Inertia::render('staff/submissions', [
            'title' => 'Quotes',
            'rows' => QuoteRequest::query()->latest('id')->get()->map(fn (QuoteRequest $quote): array => [
                'id' => $quote->id,
                'heading' => $quote->company,
                'detail' => $quote->contact_name.' · '.$quote->email.' · '.$quote->phone.' · '.$quote->fleet_size.' · '.$quote->vehicle_type,
                'body' => $quote->message,
            ])->all(),
        ]);
    }

    public function contact(): Response
    {
        return Inertia::render('staff/submissions', [
            'title' => 'Messages',
            'rows' => ContactMessage::query()->latest('id')->get()->map(fn (ContactMessage $message): array => [
                'id' => $message->id,
                'heading' => $message->subject,
                'detail' => $message->name.' · '.$message->email.' · '.$message->mobile,
                'body' => $message->message,
            ])->all(),
        ]);
    }

    public function newsletter(): Response
    {
        return Inertia::render('staff/submissions', [
            'title' => 'Newsletter',
            'rows' => Newsletter::query()->latest('id')->get()->map(fn (Newsletter $subscriber): array => [
                'id' => $subscriber->id,
                'heading' => $subscriber->email,
                'detail' => 'Subscribed',
                'body' => null,
            ])->all(),
        ]);
    }
}
