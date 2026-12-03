<?php

namespace App\Services\Booking;

use App\Models\Reservation;

final class ConfirmOutcome
{
    public function __construct(
        public readonly ?Reservation $reservation,
        public readonly bool $created,
        public readonly ?string $failure,
        public readonly ?string $step,
        public readonly ?string $window,
    ) {}

    public static function booked(Reservation $reservation, bool $created): self
    {
        return new self($reservation, $created, null, null, null);
    }

    public static function refused(string $failure, ?string $step = null, ?string $window = null): self
    {
        return new self(null, false, $failure, $step, $window);
    }
}
