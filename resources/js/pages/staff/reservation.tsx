import { Head, Link, router } from '@inertiajs/react';
import { DeskPage, Status } from '@/components/staff/desk';

type Line = { name: string; line_total: string };
type Reservation = {
    id: number;
    reference: string | null;
    status: string;
    vehicle: string | null;
    location: string | null;
    driver_name: string | null;
    driver_email: string | null;
    driver_mobile: string | null;
    driver_nationality: string | null;
    age_band: string | null;
    flight_number: string | null;
    payment_method: string | null;
    pickup_on: string;
    return_on: string;
    billed_days: number;
    daily_rate: string;
    extras_total: string;
    vat: string;
    total: string;
    lines: Line[];
};

export default function Reservation({ reservation }: { reservation: Reservation }) {
    return (
        <>
            <Head title={reservation.reference ?? 'Reservation'} />
            <DeskPage
                title={reservation.reference ?? 'Reservation'}
                note="The payment method is a record. Nothing is charged."
                action={<Status value={reservation.status} />}
            >
                <Link href="/staff/reservations" className="text-sm text-[#22448a]">All reservations</Link>
                <div className="mt-8 grid gap-12 lg:grid-cols-2">
                    <dl className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-y-3 text-sm">
                        <dt className="text-[#667085]">Car</dt>
                        <dd>{reservation.vehicle}</dd>
                        <dt className="text-[#667085]">Pickup</dt>
                        <dd>{reservation.location}</dd>
                        <dt className="text-[#667085]">Dates</dt>
                        <dd>{reservation.pickup_on} to {reservation.return_on} · {reservation.billed_days} days</dd>
                        <dt className="text-[#667085]">Driver</dt>
                        <dd>{reservation.driver_name}</dd>
                        <dt className="text-[#667085]">Email</dt>
                        <dd>{reservation.driver_email}</dd>
                        <dt className="text-[#667085]">Mobile</dt>
                        <dd>{reservation.driver_mobile}</dd>
                        <dt className="text-[#667085]">Nationality</dt>
                        <dd>{reservation.driver_nationality} · age {reservation.age_band}</dd>
                        {reservation.flight_number && (
                            <>
                                <dt className="text-[#667085]">Flight</dt>
                                <dd>{reservation.flight_number}</dd>
                            </>
                        )}
                    </dl>
                    <div>
                        <p className="text-[40px] leading-none font-semibold tracking-tight tabular-nums">KD {reservation.total}</p>
                        <dl className="mt-6 grid grid-cols-[7.5rem_minmax(0,1fr)] gap-y-3 text-sm">
                            <dt className="text-[#667085]">Daily rate</dt>
                            <dd>KD {reservation.daily_rate}</dd>
                            <dt className="text-[#667085]">Extras</dt>
                            <dd>KD {reservation.extras_total}</dd>
                            <dt className="text-[#667085]">VAT</dt>
                            <dd>KD {reservation.vat}</dd>
                            <dt className="text-[#667085]">Payment</dt>
                            <dd>{reservation.payment_method}</dd>
                        </dl>
                        <ul className="mt-6 border-t border-black/8">
                            {reservation.lines.map((line) => (
                                <li key={line.name} className="flex justify-between border-b border-black/8 py-3 text-sm">
                                    <span>{line.name}</span>
                                    <span className="tabular-nums">KD {line.line_total}</span>
                                </li>
                            ))}
                        </ul>
                        {reservation.status === 'confirmed' && (
                            <button
                                type="button"
                                className="mt-6 inline-flex h-11 items-center rounded-full border border-[#8a3a3a]/30 px-5 text-sm text-[#8a3a3a] transition hover:bg-[#f8ecec]"
                                onClick={() => router.post(`/staff/reservations/${reservation.id}/cancel`)}
                            >
                                Cancel reservation
                            </button>
                        )}
                    </div>
                </div>
            </DeskPage>
        </>
    );
}
