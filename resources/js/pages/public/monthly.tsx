import { Head } from '@inertiajs/react';
import { VehicleCard, type VehicleCardData } from '@/components/vehicle-card';

export default function Monthly({ vehicles }: { vehicles: VehicleCardData[] }) {
    return (
        <>
            <Head title="Monthly Rental" />
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
                <h1 className="text-4xl font-semibold tracking-tight text-[#142033]">
                    Monthly rental
                </h1>
                <p className="mt-3 max-w-xl text-base leading-7 text-[#5c6570]">
                    Choose a car with a monthly rate. The request goes to the
                    desk and does not hold the car.
                </p>
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {vehicles.map((vehicle) => (
                        <VehicleCard
                            key={vehicle.id}
                            vehicle={vehicle}
                            rate="monthly"
                            href="/monthly-rental"
                        />
                    ))}
                </div>
            </section>
        </>
    );
}
