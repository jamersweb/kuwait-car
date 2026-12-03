<?php

namespace App\Services\Booking;

final class Draft
{
    /**
     * @param  list<int>  $extraIds
     */
    public function __construct(
        public string $token,
        public ?int $vehicleId,
        public ?int $locationId,
        public ?string $pickupAt,
        public ?string $returnAt,
        public ?string $driverName,
        public ?string $driverEmail,
        public ?string $driverMobile,
        public ?string $driverNationality,
        public ?string $ageBand,
        public ?string $flightNumber,
        public array $extraIds,
        public ?string $paymentMethod,
    ) {}

    /**
     * @return array{
     *     location_id: int|string,
     *     pickup_date: string,
     *     pickup_time: string,
     *     return_date: string,
     *     return_time: string,
     *     driver_name: string,
     *     driver_email: string,
     *     driver_mobile: string,
     *     driver_nationality: string,
     *     age_band: string,
     *     flight_number: string
     * }
     */
    public function fields(): array
    {
        return [
            'location_id' => $this->locationId ?? '',
            'pickup_date' => $this->pickupAt === null ? '' : substr($this->pickupAt, 0, 10),
            'pickup_time' => $this->pickupAt === null ? '' : substr($this->pickupAt, 11, 5),
            'return_date' => $this->returnAt === null ? '' : substr($this->returnAt, 0, 10),
            'return_time' => $this->returnAt === null ? '' : substr($this->returnAt, 11, 5),
            'driver_name' => $this->driverName ?? '',
            'driver_email' => $this->driverEmail ?? '',
            'driver_mobile' => $this->driverMobile ?? '',
            'driver_nationality' => $this->driverNationality ?? '',
            'age_band' => $this->ageBand ?? '',
            'flight_number' => $this->flightNumber ?? '',
        ];
    }
}
