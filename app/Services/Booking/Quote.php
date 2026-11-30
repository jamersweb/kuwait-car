<?php

namespace App\Services\Booking;

final class Quote
{
    /**
     * @param  list<array{code: string, name: string, daily_price: string, line_total: string}>  $lines
     */
    public function __construct(
        public readonly string $base,
        public readonly string $extrasTotal,
        public readonly string $vat,
        public readonly string $total,
        public readonly array $lines,
    ) {}
}
