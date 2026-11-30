<?php

namespace App\Services\Booking;

final class RentalWindow
{
    /**
     * @param  list<string>  $heldDates
     */
    public function __construct(
        public readonly int $billedDays,
        public readonly string $pickupOn,
        public readonly string $returnOn,
        public readonly string $holdUntil,
        public readonly array $heldDates,
    ) {}
}
