import { Link } from '@inertiajs/react';
import { Check, Fuel, Settings2, Users } from 'lucide-react';
import { fleetPhoto, kd } from '@/lib/fleet-photos';

export type VehicleCardData = {
    id: number;
    name: string;
    category: string;
    transmission: string;
    seats: number;
    fuel: string;
    subtitle: string;
    daily_rate: string;
    monthly_rate: string | null;
    photo?: string | null;
};

const monthlyPerks = [
    'Delivery across Kuwait',
    'A desk follows the request',
    'No charge on this site',
];

export function VehicleCard({
    vehicle,
    rate = 'daily',
    href = '/reserve',
    layout = 'grid',
    action,
}: {
    vehicle: VehicleCardData;
    rate?: 'daily' | 'monthly';
    href?: string;
    layout?: 'grid' | 'list';
    action?: string;
}) {
    const amount = rate === 'monthly' ? vehicle.monthly_rate : vehicle.daily_rate;
    const unit = rate === 'monthly' ? 'mo' : 'day';
    const label = action ?? (rate === 'monthly' ? 'Book Monthly Deal' : 'Rent Now');

    return (
        <article
            className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)] ${layout === 'list' ? 'sm:grid sm:grid-cols-[280px_1fr]' : ''}`}
        >
            <img
                src={vehicle.photo ?? fleetPhoto(vehicle.name)}
                alt={vehicle.name}
                className={`w-full object-cover ${layout === 'list' ? 'h-48 sm:h-full' : 'h-48'}`}
            />
            <div className="p-4">
                <p className="text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                    {vehicle.category}
                </p>
                <h2 className="mt-1 text-[17px] font-semibold text-[#1a2744]">
                    {vehicle.name}
                </h2>
                <p className="text-sm text-slate-500">{vehicle.subtitle}</p>
                <ul className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                    <li className="inline-flex items-center gap-1">
                        <Users className="size-3.5 text-[#204395]" /> {vehicle.seats}
                    </li>
                    <li className="inline-flex items-center gap-1">
                        <Settings2 className="size-3.5 text-[#204395]" /> {vehicle.transmission}
                    </li>
                    <li className="inline-flex items-center gap-1">
                        <Fuel className="size-3.5 text-[#204395]" /> {vehicle.fuel}
                    </li>
                </ul>
                {rate === 'monthly' && (
                    <ul className="mt-3 grid gap-1.5 text-sm text-slate-600">
                        {monthlyPerks.map((perk) => (
                            <li key={perk} className="flex items-center gap-2">
                                <Check className="size-3.5 text-[#204395]" />
                                {perk}
                            </li>
                        ))}
                    </ul>
                )}
                <div
                    className={`mt-4 flex gap-3 ${rate === 'monthly' ? 'flex-col' : 'items-end justify-between'}`}
                >
                    <p className="text-xs text-slate-500">
                        Starting at
                        <span className="mt-0.5 block text-lg font-semibold text-[#204395]">
                            KD {kd(amount)}
                            <span className="text-xs font-normal text-slate-400">
                                {' '}
                                / {unit}
                            </span>
                        </span>
                    </p>
                    <Link
                        href={href}
                        className={`inline-flex h-10 items-center justify-center rounded-md bg-[#204395] px-4 text-sm font-medium text-white hover:bg-[#18357a] ${rate === 'monthly' ? 'w-full' : ''}`}
                    >
                        {label}
                    </Link>
                </div>
            </div>
        </article>
    );
}
