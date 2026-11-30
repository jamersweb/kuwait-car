<?php

namespace App\Models;

use Database\Factories\ExtraFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['name', 'code', 'daily_price', 'requires_airport'])]
class Extra extends Model
{
    /** @use HasFactory<ExtraFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'daily_price' => 'decimal:3',
            'requires_airport' => 'boolean',
        ];
    }
}
