import { Head, Link, router, usePage } from '@inertiajs/react';
import { DeskPage, primaryButton, quietButton, rowLink } from '@/components/staff/desk';
import { knownFleetPhoto } from '@/lib/fleet-photos';

type Car = {
    id: number;
    name: string;
    category: string;
    daily_rate: string;
    quantity: number;
    photo_url: string | null;
};

export default function Cars({ vehicles }: { vehicles: Car[] }) {
    const errors = usePage().props.errors as { vehicle?: string } | undefined;

    return (
        <>
            <Head title="Cars" />
            <DeskPage
                title="Cars"
                note="Rates, quantity, and photos. Quantity zero hides a model."
                action={<Link href="/staff/cars/create" className={primaryButton}>Add a car</Link>}
            >
                {errors?.vehicle && <p className="mb-4 text-sm text-[#9b2c2c]">{errors.vehicle}</p>}
                <div>
                    {vehicles.map((vehicle) => {
                        const photo = vehicle.photo_url ?? knownFleetPhoto(vehicle.name);

                        return (
                            <div key={vehicle.id} className={`grid grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-4 border-t border-black/8 py-3 ${rowLink}`}>
                                {photo ? (
                                    <img src={photo} alt="" className="size-[72px] rounded-xl object-cover" />
                                ) : (
                                    <div className="size-[72px] rounded-xl bg-[#0f141c]" />
                                )}
                                <div>
                                    <p className="font-medium text-[#12141a]">{vehicle.name}</p>
                                    <p className="mt-1 text-sm text-[#667085]">
                                        {vehicle.category} · KD {vehicle.daily_rate} a day · {vehicle.quantity === 0 ? 'Hidden' : `quantity ${vehicle.quantity}`}
                                    </p>
                                </div>
                                <div className="flex gap-1">
                                    <Link href={`/staff/cars/${vehicle.id}/edit`} className={quietButton}>Edit</Link>
                                    <button
                                        type="button"
                                        className="inline-flex h-10 items-center rounded-full px-3 text-sm text-[#8a3a3a] transition hover:bg-[#f8ecec]"
                                        onClick={() => {
                                            if (window.confirm(`Remove ${vehicle.name}? Cars with reservations stay on file.`)) {
                                                router.delete(`/staff/cars/${vehicle.id}`);
                                            }
                                        }}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </DeskPage>
        </>
    );
}
