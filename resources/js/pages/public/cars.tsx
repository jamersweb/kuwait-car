import { Head, Link, router } from '@inertiajs/react';
import { VehicleCard, type VehicleCardData } from '@/components/vehicle-card';

type Filters = {
    category: string;
    transmission: string;
    seats: string;
};

export default function Cars({
    vehicles,
    filters,
    categories,
    transmissions,
    seatOptions,
}: {
    vehicles: VehicleCardData[];
    filters: Filters;
    categories: string[];
    transmissions: string[];
    seatOptions: number[];
}) {
    function apply(next: Partial<Filters>) {
        router.get(
            '/cars',
            {
                category: next.category ?? filters.category,
                transmission: next.transmission ?? filters.transmission,
                seats: next.seats ?? filters.seats,
            },
            { preserveState: true, replace: true },
        );
    }

    return (
        <>
            <Head title="Cars" />
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
                <h1 className="text-4xl font-semibold tracking-tight text-[#142033]">
                    Cars
                </h1>
                <p className="mt-3 max-w-xl text-base leading-7 text-[#5c6570]">
                    Filter the fleet by category, transmission, and seats.
                </p>

                <form className="mt-8 grid gap-3 sm:grid-cols-3" method="get" action="/cars">
                    <label className="grid gap-1 text-sm">
                        Category
                        <select
                            name="category"
                            value={filters.category}
                            onChange={(event) => apply({ category: event.target.value })}
                            className="h-10 border border-[#e4ddd2] bg-white px-3"
                        >
                            <option value="">Any category</option>
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className="grid gap-1 text-sm">
                        Transmission
                        <select
                            name="transmission"
                            value={filters.transmission}
                            onChange={(event) =>
                                apply({ transmission: event.target.value })
                            }
                            className="h-10 border border-[#e4ddd2] bg-white px-3"
                        >
                            <option value="">Any transmission</option>
                            {transmissions.map((transmission) => (
                                <option key={transmission} value={transmission}>
                                    {transmission}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className="grid gap-1 text-sm">
                        Seats
                        <select
                            name="seats"
                            value={filters.seats}
                            onChange={(event) => apply({ seats: event.target.value })}
                            className="h-10 border border-[#e4ddd2] bg-white px-3"
                        >
                            <option value="">Any seats</option>
                            {seatOptions.map((seats) => (
                                <option key={seats} value={seats}>
                                    {seats}
                                </option>
                            ))}
                        </select>
                    </label>
                </form>

                {vehicles.length === 0 ? (
                    <div className="mt-10 border border-dashed border-[#e4ddd2] px-6 py-10">
                        <p className="text-lg text-[#142033]">
                            No cars match these filters.
                        </p>
                        <Link href="/cars" className="mt-3 inline-block text-sm underline">
                            Clear filters
                        </Link>
                    </div>
                ) : (
                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {vehicles.map((vehicle) => (
                            <VehicleCard key={vehicle.id} vehicle={vehicle} />
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}
