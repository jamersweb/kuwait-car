<?php

namespace App\Services\Booking;

class QuoteCalculator
{
    /**
     * @param  numeric-string  $dailyRate
     * @param  list<array{code: string, name: string, daily_price: numeric-string, requires_airport: bool}>  $extras
     */
    public function quote(string $dailyRate, int $billedDays, array $extras, bool $pickupIsAirport): Quote
    {
        $days = $this->days($billedDays);
        $base = $this->multiply($this->scale($dailyRate), $days);
        $extrasTotal = '0.000';
        $lines = [];

        foreach ($extras as $extra) {
            if ($extra['requires_airport'] && ! $pickupIsAirport) {
                continue;
            }

            $dailyPrice = $this->scale($extra['daily_price']);
            $lineTotal = $this->multiply($dailyPrice, $days);
            $extrasTotal = $this->add($extrasTotal, $lineTotal);
            $lines[] = [
                'code' => $extra['code'],
                'name' => $extra['name'],
                'daily_price' => $dailyPrice,
                'line_total' => $lineTotal,
            ];
        }

        $subtotal = $this->add($base, $extrasTotal);
        $vat = $this->multiply($subtotal, '0');

        return new Quote(
            base: $base,
            extrasTotal: $extrasTotal,
            vat: $vat,
            total: $this->add($subtotal, $vat),
            lines: $lines,
        );
    }

    /**
     * @param  numeric-string  $amount
     * @return numeric-string
     */
    private function scale(string $amount): string
    {
        return $this->add($amount, '0');
    }

    /**
     * @return numeric-string
     */
    private function days(int $billedDays): string
    {
        return sprintf('%d', $billedDays);
    }

    /**
     * @param  numeric-string  $left
     * @param  numeric-string  $right
     * @return numeric-string
     */
    private function add(string $left, string $right): string
    {
        return bcadd($left, $right, 3);
    }

    /**
     * @param  numeric-string  $left
     * @param  numeric-string  $right
     * @return numeric-string
     */
    private function multiply(string $left, string $right): string
    {
        return bcmul($left, $right, 3);
    }
}
