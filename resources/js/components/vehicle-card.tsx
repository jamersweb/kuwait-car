import { Link } from '@inertiajs/react';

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
};

export function VehicleCard({
    vehicle,
    rate = 'daily',
    href = '/reserve',
}: {
    vehicle: VehicleCardData;
    rate?: 'daily' | 'monthly';
    href?: string;
}) {
    const amount = rate === 'monthly' ? vehicle.monthly_rate : vehicle.daily_rate;
    const unit = rate === 'monthly' ? 'month' : 'day';

    return (
        <article className="flex flex-col border border-[#e4ddd2] bg-white">
            <div className="flex h-36 items-end bg-[#142033] px-4 py-4">
                <p className="text-xs tracking-[0.16em] text-[#f3e6c8] uppercase">
                    {vehicle.category}
                </p>
            </div>
            <div className="flex flex-1 flex-col px-4 py-4">
                <h2 className="text-lg font-semibold text-[#142033]">
                    {vehicle.name}
                </h2>
                <p className="mt-1 text-sm text-[#5c6570]">{vehicle.subtitle}</p>
                <p className="mt-3 text-sm text-[#5c6570]">
                    {vehicle.transmission} · {vehicle.seats} seats · {vehicle.fuel}
                </p>
                <p className="mt-4 text-sm font-medium text-[#142033]">
                    KD {amount} / {unit}
                </p>
                <Link
                    href={href}
                    className="mt-4 inline-flex h-9 items-center self-start rounded-sm bg-[#142033] px-3 text-sm text-[#f6f3ee]"
                >
                    {rate === 'monthly' ? 'Request' : 'Select'}
                </Link>
            </div>
        </article>
    );
}
