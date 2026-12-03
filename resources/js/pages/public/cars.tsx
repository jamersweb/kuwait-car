import { Head, Link, router } from '@inertiajs/react';
import { Calendar, Clock, LayoutGrid, List, MapPin } from 'lucide-react';
import { useState } from 'react';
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
    const [layout, setLayout] = useState<'grid' | 'list'>('grid');
    const [sort, setSort] = useState<'name' | 'price'>('name');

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

    const shown = [...vehicles].sort((left, right) => {
        if (sort === 'price') {
            return Number(left.daily_rate) - Number(right.daily_rate);
        }

        return left.name.localeCompare(right.name);
    });

    return (
        <>
            <Head title="Cars" />
            <section className="relative flex min-h-[420px] items-end justify-center bg-[#0e141b] pb-24">
                <img src="/images/brand/hero-cars.jpg" alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-[#0e141b]/55" />
                <div className="relative px-4 text-center text-white">
                    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Browse Our Fleet</h1>
                    <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85">
                        Choose a category, a transmission, and the number of seats. Empty filters can be cleared.
                    </p>
                </div>
            </section>

            <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-4">
                <div className="rounded-2xl bg-white p-4 shadow-[0_18px_50px_rgba(15,23,42,0.16)]">
                    <div className="flex flex-wrap gap-1 text-sm">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-3 py-2 text-[#1a2744]">
                            <MapPin className="size-3.5 text-[#204395]" /> Pickup & Return
                        </span>
                        <Link href="/monthly-rental" className="rounded-md px-3 py-2 text-slate-600 hover:bg-slate-50">Monthly Rental</Link>
                        <Link href="/corporate" className="rounded-md px-3 py-2 text-slate-600 hover:bg-slate-50">Corporate & Fleet</Link>
                        <Link href="/airport-pickup" className="rounded-md px-3 py-2 text-slate-600 hover:bg-slate-50">Airport Pickup</Link>
                    </div>
                    <form action="/cars" className="mt-4 grid items-end gap-3 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
                        <label className="grid gap-1 text-[11px] tracking-wide text-slate-500 uppercase">
                            Pickup location
                            <span className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 px-3">
                                <MapPin className="size-4 text-[#204395]" />
                                <select name="category" defaultValue={filters.category} className="w-full bg-transparent text-sm text-[#1a2744] normal-case outline-none">
                                    <option value="">Kuwait City Flagship</option>
                                    {categories.map((category) => (
                                        <option key={category} value={category}>{category}</option>
                                    ))}
                                </select>
                            </span>
                        </label>
                        <label className="grid gap-1 text-[11px] tracking-wide text-slate-500 uppercase">
                            Transmission
                            <span className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 px-3">
                                <Clock className="size-4 text-[#204395]" />
                                <select name="transmission" defaultValue={filters.transmission} className="w-full bg-transparent text-sm text-[#1a2744] normal-case outline-none">
                                    <option value="">Any transmission</option>
                                    {transmissions.map((transmission) => (
                                        <option key={transmission} value={transmission}>{transmission}</option>
                                    ))}
                                </select>
                            </span>
                        </label>
                        <label className="grid gap-1 text-[11px] tracking-wide text-slate-500 uppercase">
                            Seats
                            <span className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 px-3">
                                <Calendar className="size-4 text-[#204395]" />
                                <select name="seats" defaultValue={filters.seats} className="w-full bg-transparent text-sm text-[#1a2744] normal-case outline-none">
                                    <option value="">Any seats</option>
                                    {seatOptions.map((seats) => (
                                        <option key={seats} value={seats}>{seats}</option>
                                    ))}
                                </select>
                            </span>
                        </label>
                        <label className="grid gap-1 text-[11px] tracking-wide text-slate-500 uppercase">
                            Return date
                            <span className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 px-3">
                                <Calendar className="size-4 text-[#204395]" />
                                <input type="date" className="w-full bg-transparent text-sm text-[#1a2744] outline-none" />
                            </span>
                        </label>
                        <button className="h-11 rounded-lg bg-[#204395] px-5 text-sm font-medium text-white">Search Cars</button>
                    </form>
                </div>
            </div>

            <section id="fleet" className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-[250px_1fr]">
                <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-semibold">Filters</h2>
                        <Link href="/cars" className="text-xs text-[#204395]">Clear</Link>
                    </div>
                    <fieldset className="mt-5">
                        <legend className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Category</legend>
                        <div className="mt-3 grid gap-2">
                            {categories.map((category) => (
                                <label key={category} className="flex items-center gap-2 text-sm">
                                    <input
                                        type="checkbox"
                                        checked={filters.category === category}
                                        onChange={() => apply({ category: filters.category === category ? '' : category })}
                                    />
                                    {category}
                                </label>
                            ))}
                        </div>
                    </fieldset>
                    <fieldset className="mt-5">
                        <legend className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Transmission</legend>
                        <div className="mt-3 grid gap-2">
                            {transmissions.map((transmission) => (
                                <label key={transmission} className="flex items-center gap-2 text-sm">
                                    <input
                                        type="radio"
                                        name="transmission-filter"
                                        checked={filters.transmission === transmission}
                                        onChange={() => apply({ transmission })}
                                    />
                                    {transmission}
                                </label>
                            ))}
                        </div>
                    </fieldset>
                    <fieldset className="mt-5">
                        <legend className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Seats</legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {seatOptions.map((seats) => (
                                <button
                                    key={seats}
                                    type="button"
                                    onClick={() => apply({ seats: filters.seats === String(seats) ? '' : String(seats) })}
                                    className={`h-8 rounded-md border px-2 text-xs ${filters.seats === String(seats) ? 'border-[#204395] bg-[#204395] text-white' : 'border-slate-200'}`}
                                >
                                    {seats}
                                </button>
                            ))}
                        </div>
                    </fieldset>
                </aside>

                <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm text-slate-500">{shown.length} cars</p>
                        <div className="flex items-center gap-2">
                            <select
                                value={sort}
                                onChange={(event) => setSort(event.target.value as 'name' | 'price')}
                                className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm"
                                aria-label="Sort cars"
                            >
                                <option value="name">Name</option>
                                <option value="price">Price</option>
                            </select>
                            <button type="button" aria-label="Grid" onClick={() => setLayout('grid')} className={`grid size-10 place-items-center rounded-lg border ${layout === 'grid' ? 'border-[#204395] text-[#204395]' : 'border-slate-200 text-slate-400'}`}>
                                <LayoutGrid className="size-4" />
                            </button>
                            <button type="button" aria-label="List" onClick={() => setLayout('list')} className={`grid size-10 place-items-center rounded-lg border ${layout === 'list' ? 'border-[#204395] text-[#204395]' : 'border-slate-200 text-slate-400'}`}>
                                <List className="size-4" />
                            </button>
                        </div>
                    </div>
                    {shown.length === 0 ? (
                        <div className="mt-4 rounded-2xl border border-dashed border-slate-300 px-6 py-12">
                            <p className="text-lg text-[#1a2744]">No cars match these filters.</p>
                            <Link href="/cars" className="mt-3 inline-block text-sm text-[#204395] underline">Clear filters</Link>
                        </div>
                    ) : (
                        <div className={`mt-4 grid gap-5 ${layout === 'grid' ? 'sm:grid-cols-2 xl:grid-cols-3' : ''}`}>
                            {shown.map((vehicle) => (
                                <VehicleCard key={vehicle.id} vehicle={vehicle} layout={layout} />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
