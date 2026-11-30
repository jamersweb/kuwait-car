import { Link } from '@inertiajs/react';
import { Head } from '@inertiajs/react';
import { VehicleCard, type VehicleCardData } from '@/components/vehicle-card';

export default function Home({ vehicles }: { vehicles: VehicleCardData[] }) {
    return (
        <>
            <Head title="Home" />
            <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-[#101820]">
                <div
                    className="absolute inset-0 bg-[radial-gradient(1200px_500px_at_80%_20%,rgba(212,168,92,0.28),transparent_55%),linear-gradient(180deg,#1c2a3d_0%,#101820_70%)]"
                    aria-hidden
                />
                <div className="relative mx-auto w-full max-w-6xl px-4 pt-16 pb-16 sm:px-6 sm:pb-24">
                    <p className="text-xs tracking-[0.22em] text-[#f3e6c8] uppercase">
                        Kuwait
                    </p>
                    <h1 className="mt-4 max-w-xl text-4xl leading-[1.05] font-semibold text-[#f6f3ee] sm:text-6xl">
                        Drive Your Dream Car Across Kuwait
                    </h1>
                    <p className="mt-5 max-w-md text-base leading-7 text-[#d9d3c8]">
                        Daily rental and airport pickup from one reservation.
                        Monthly hire and fleet quotes go to the desk.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link
                            href="/reserve"
                            className="inline-flex h-11 items-center rounded-sm bg-[#f3e6c8] px-5 text-sm font-medium text-[#142033]"
                        >
                            Book Now
                        </Link>
                        <Link
                            href="/cars"
                            className="inline-flex h-11 items-center rounded-sm border border-[#f3e6c8]/40 px-5 text-sm text-[#f6f3ee]"
                        >
                            Browse the fleet
                        </Link>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                <div className="flex items-end justify-between gap-4">
                    <h2 className="text-3xl font-semibold text-[#142033]">
                        Cars ready to reserve
                    </h2>
                    <Link href="/cars" className="text-sm text-[#142033]">
                        All cars
                    </Link>
                </div>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {vehicles.map((vehicle) => (
                        <VehicleCard key={vehicle.id} vehicle={vehicle} />
                    ))}
                </div>
            </section>

            <section className="bg-[#142033] text-[#f6f3ee]">
                <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-3">
                    <div>
                        <h2 className="text-2xl font-semibold">Airport pickup</h2>
                        <p className="mt-3 text-sm leading-6 text-[#d9d3c8]">
                            Meet the car at Kuwait International Airport. The
                            same reservation covers a city pickup.
                        </p>
                        <Link href="/airport-pickup" className="mt-4 inline-block text-sm text-[#f3e6c8]">
                            Airport pickup
                        </Link>
                    </div>
                    <div>
                        <h2 className="text-2xl font-semibold">Monthly hire</h2>
                        <p className="mt-3 text-sm leading-6 text-[#d9d3c8]">
                            A month, a quarter, or a year. The desk replies
                            with the car. Nothing is charged on this site.
                        </p>
                        <Link href="/monthly-rental" className="mt-4 inline-block text-sm text-[#f3e6c8]">
                            Monthly rental
                        </Link>
                    </div>
                    <div>
                        <h2 className="text-2xl font-semibold">Corporate fleet</h2>
                        <p className="mt-3 text-sm leading-6 text-[#d9d3c8]">
                            Tell us the company, the fleet size, and the
                            vehicle type. A quote follows from the desk.
                        </p>
                        <Link href="/corporate" className="mt-4 inline-block text-sm text-[#f3e6c8]">
                            Corporate & fleet
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
