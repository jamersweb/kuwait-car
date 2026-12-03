import { Head, Link } from '@inertiajs/react';
import { DeskPage, rowLink, Status } from '@/components/staff/desk';

type Reservation = {
    id: number;
    reference: string | null;
    status: string;
    vehicle: string | null;
    location: string | null;
    driver_name: string | null;
    pickup_on: string;
    return_on: string;
    total: string;
};

export default function Reservations({ reservations }: { reservations: Reservation[] }) {
    return (
        <>
            <Head title="Reservations" />
            <DeskPage title="Reservations" note="Newest first. Open a row to cancel it.">
                <div>
                    {reservations.length === 0 && <p className="text-sm text-[#667085]">No reservations yet.</p>}
                    {reservations.map((reservation) => (
                        <Link
                            key={reservation.id}
                            href={`/staff/reservations/${reservation.id}`}
                            className={`grid gap-2 border-t border-black/8 py-4 sm:grid-cols-[minmax(0,1fr)_auto] ${rowLink}`}
                        >
                            <div>
                                <p className="font-medium">{reservation.reference ?? 'No reference'}</p>
                                <p className="mt-1 text-sm text-[#667085]">
                                    {reservation.vehicle} · {reservation.driver_name} · {reservation.pickup_on} to {reservation.return_on}
                                </p>
                            </div>
                            <div className="flex items-center gap-3 sm:justify-end">
                                <Status value={reservation.status} />
                                <span className="text-sm tabular-nums">KD {reservation.total}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </DeskPage>
        </>
    );
}
