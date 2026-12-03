<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['company', 'contact_name', 'phone', 'email', 'fleet_size', 'vehicle_type', 'message'])]
class QuoteRequest extends Model
{
    protected $table = 'quotes';

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'fleet_size' => 'integer',
        ];
    }
}
