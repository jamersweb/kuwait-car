import { Head, router } from '@inertiajs/react';
import { Fuel, Settings2, Users } from 'lucide-react';
import { fleetPhoto, kd } from '@/lib/fleet-photos';
import { primaryButton, WizardFrame } from '@/pages/public/reserve/frame';

type Vehicle = {
    id: number;
    name: string;
    category: string;
    transmission: string;
    seats: number;
    fuel: string;
    subtitle: string;
    daily_rate: string;
    photo?: string | null;
};

export default function VehicleStep({
    vehicles,
    filters,
    categories,
    transmissions,
    seatOptions,
    selectedId,
    notice,
}: {
    vehicles: Vehicle[];
    filters: { category: string; transmission: string; seats: string };
    categories: string[];
    transmissions: string[];
    seatOptions: number[];
    selectedId: number | null;
    notice: string | null;
}) {
    return (
        <>
            <Head title="Choose a vehicle" />
            <WizardFrame step={1} title="Choose a vehicle" lede="Daily rental and airport pickup use this same reservation. A car with nothing left to book stays off this list.">
                {notice && (
                    <p data-test="wizard-notice" className="mb-6 rounded-xl border border-[#22448a] bg-[#eff6ff] px-4 py-3 text-sm text-[#142033]">
                        {notice}
                    </p>
                )}
                <form action="/reserve" method="get" className="grid gap-3 rounded-2xl border border-[#d8d8d8] bg-white p-4 sm:grid-cols-4">
                    <label className="grid gap-1 text-xs font-medium text-[#727272]">
                        Category
                        <select name="category" defaultValue={filters.category} className="h-11 rounded-lg border border-[#d8d8d8] px-3 text-sm text-[#1f2021]">
                            <option value="">Any</option>
                            {categories.map((category) => (
                                <option key={category}>{category}</option>
                            ))}
                        </select>
                    </label>
                    <label className="grid gap-1 text-xs font-medium text-[#727272]">
                        Transmission
                        <select name="transmission" defaultValue={filters.transmission} className="h-11 rounded-lg border border-[#d8d8d8] px-3 text-sm text-[#1f2021]">
                            <option value="">Any</option>
                            {transmissions.map((transmission) => (
                                <option key={transmission}>{transmission}</option>
                            ))}
                        </select>
                    </label>
                    <label className="grid gap-1 text-xs font-medium text-[#727272]">
                        Seats
                        <select name="seats" defaultValue={filters.seats} className="h-11 rounded-lg border border-[#d8d8d8] px-3 text-sm text-[#1f2021]">
                            <option value="">Any</option>
                            {seatOptions.map((seats) => (
                                <option key={seats} value={seats}>
                                    {seats}
                                </option>
                            ))}
                        </select>
                    </label>
                    <button type="submit" className={`${primaryButton} self-end`}>
                        Search cars
                    </button>
                </form>
                {vehicles.length === 0 ? (
                    <p className="mt-8 rounded-2xl border border-dashed border-[#d8d8d8] px-4 py-10 text-center text-sm text-[#727272]">No cars match those filters.</p>
                ) : (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {vehicles.map((vehicle) => (
                            <article key={vehicle.id} className={`overflow-hidden rounded-2xl border bg-white ${selectedId === vehicle.id ? 'border-[#22448a]' : 'border-[#d8d8d8]'}`}>
                                <img src={vehicle.photo ?? fleetPhoto(vehicle.name)} alt="" className="h-40 w-full object-cover" />
                                <div className="p-4">
                                    <p className="text-xs font-semibold tracking-wide text-[#22448a] uppercase">{vehicle.category}</p>
                                    <h2 className="mt-1 text-lg font-medium text-[#1f2021] [font-family:'Clash_Display',sans-serif]">{vehicle.name}</h2>
                                    <p className="text-sm text-[#727272]">{vehicle.subtitle}</p>
                                    <p className="mt-3 flex flex-wrap gap-3 text-xs text-[#393b3a]">
                                        <span className="inline-flex items-center gap-1">
                                            <Users className="size-3.5" /> {vehicle.seats} seats
                                        </span>
                                        <span className="inline-flex items-center gap-1">
                                            <Settings2 className="size-3.5" /> {vehicle.transmission}
                                        </span>
                                        <span className="inline-flex items-center gap-1">
                                            <Fuel className="size-3.5" /> {vehicle.fuel}
                                        </span>
                                    </p>
                                    <div className="mt-4 flex items-center justify-between">
                                        <p className="text-sm font-semibold text-[#121315]">
                                            KD {kd(vehicle.daily_rate)} <span className="font-normal text-[#727272]">/ day</span>
                                        </p>
                                        <button type="button" className={primaryButton} onClick={() => router.post('/reserve/vehicle', { vehicle_id: vehicle.id })}>
                                            Select
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </WizardFrame>
        </>
    );
}
