<?php

namespace App\Models;

use Database\Factories\ReservationFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable([
    'vehicle_id',
    'location_id',
    'pickup_at',
    'return_at',
    'pickup_on',
    'return_on',
    'hold_until',
    'billed_days',
    'daily_rate',
    'extras_total',
    'vat',
    'total',
    'payment_method',
    'reference',
    'wizard_token',
    'status',
    'driver_name',
    'driver_email',
    'driver_mobile',
    'driver_nationality',
    'age_band',
    'flight_number',
])]
class Reservation extends Model
{
    /** @use HasFactory<ReservationFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'pickup_at' => 'datetime',
            'return_at' => 'datetime',
            'pickup_on' => 'date',
            'return_on' => 'date',
            'hold_until' => 'date',
            'billed_days' => 'integer',
            'daily_rate' => 'decimal:3',
            'extras_total' => 'decimal:3',
            'vat' => 'decimal:3',
            'total' => 'decimal:3',
        ];
    }

    /**
     * @return BelongsTo<Vehicle, $this>
     */
    public function vehicle(): BelongsTo
    {
        return $this->belongsTo(Vehicle::class);
    }

    /**
     * @return BelongsTo<Location, $this>
     */
    public function location(): BelongsTo
    {
        return $this->belongsTo(Location::class);
    }

    /**
     * @return HasMany<ReservationLine, $this>
     */
    public function lines(): HasMany
    {
        return $this->hasMany(ReservationLine::class);
    }
}
