<?php

namespace App\Services\Booking;

use RuntimeException;

class InvalidRentalWindow extends RuntimeException
{
    public function __construct(public readonly string $reason)
    {
        parent::__construct($reason);
    }
}
