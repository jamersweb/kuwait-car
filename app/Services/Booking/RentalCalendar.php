<?php

namespace App\Services\Booking;

use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;

class RentalCalendar
{
    public function describe(CarbonInterface $pickup, CarbonInterface $return, CarbonInterface $now): RentalWindow
    {
        $pickupAt = CarbonImmutable::parse($pickup)->timezone('Asia/Kuwait');
        $returnAt = CarbonImmutable::parse($return)->timezone('Asia/Kuwait');
        $nowAt = CarbonImmutable::parse($now)->timezone('Asia/Kuwait');

        if ($pickupAt->lessThanOrEqualTo($nowAt)) {
            throw new InvalidRentalWindow('pickup_not_after_now');
        }

        if ($returnAt->lessThanOrEqualTo($pickupAt)) {
            throw new InvalidRentalWindow('return_not_after_pickup');
        }

        $pickupDay = $pickupAt->startOfDay();
        $returnDay = $returnAt->startOfDay();
        $span = (int) $pickupDay->diffInDays($returnDay);

        if ($span > 30) {
            throw new InvalidRentalWindow('longer_than_30_days');
        }

        $billedDays = max($span, 1);
        $heldDates = [];

        for ($offset = 0; $offset < $billedDays; $offset++) {
            $heldDates[] = $pickupDay->addDays($offset)->toDateString();
        }

        return new RentalWindow(
            billedDays: $billedDays,
            pickupOn: $pickupDay->toDateString(),
            returnOn: $returnDay->toDateString(),
            holdUntil: $pickupDay->addDays($billedDays)->toDateString(),
            heldDates: $heldDates,
        );
    }
}
