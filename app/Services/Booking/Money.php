<?php

namespace App\Services\Booking;

use UnexpectedValueException;

final class Money
{
    /**
     * @return numeric-string
     */
    public static function scale(mixed $value): string
    {
        if (is_int($value)) {
            return bcadd((string) $value, '0', 3);
        }

        if (is_float($value)) {
            $value = number_format($value, 3, '.', '');
        }

        if (! is_string($value) || preg_match('/^(-?)(\d+)(?:\.(\d+))?$/', $value, $matches) !== 1) {
            throw new UnexpectedValueException('Rate is not a decimal string.');
        }

        $whole = (string) (int) $matches[2];
        $fractionDigits = substr(str_pad($matches[3] ?? '0', 3, '0'), 0, 3);
        $fraction = bcdiv((string) (int) $fractionDigits, '1000', 3);
        $amount = bcadd($whole, $fraction, 3);

        if ($matches[1] === '-') {
            return bcsub('0', $amount, 3);
        }

        return $amount;
    }
}
