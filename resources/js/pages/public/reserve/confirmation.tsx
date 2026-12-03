import { Head, Link } from '@inertiajs/react';

type Reservation = {
    reference: string;
    total: string;
    vat: string;
    daily_rate: string;
    extras_total: string;
    billed_days: number;
    payment_method: string | null;
    driver_name: string | null;
    driver_email: string | null;
    driver_mobile: string | null;
    vehicle: string | null;
    location: string | null;
    pickup_at: string | null;
    return_at: string | null;
    lines: { name: string; line_total: string }[];
};

const paymentLabels: Record<string, string> = {
    knet: 'KNET',
    credit_card: 'Credit card',
    pay_at_handover: 'Pay at handover',
};

export default function Confirmation({ reservation }: { reservation: Reservation | null }) {
    return (
        <>
            <Head title={reservation ? 'Reservation confirmed' : 'Reservation'} />
            <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
                {reservation ? (
                    <div className="rounded-3xl border border-[#d8d8d8] bg-white p-6 sm:p-8">
                        <p className="text-xs font-semibold tracking-[0.16em] text-[#22448a] uppercase">Safe demo reservation</p>
                        <h1 className="mt-2 text-4xl font-medium text-[#121315] [font-family:'Clash_Display',sans-serif]">You are booked</h1>
                        <p className="mt-3 text-sm leading-6 text-[#727272]">Nothing was charged and no message was sent. Keep this reference for the desk.</p>
                        <p className="mt-6 text-sm text-[#727272]">Reference</p>
                        <p data-test="reservation-reference" className="text-3xl font-semibold tracking-wide text-[#22448a]">
                            {reservation.reference}
                        </p>
                        <p className="mt-6 text-sm text-[#727272]">Total</p>
                        <p className="text-3xl font-semibold text-[#121315]">KD {reservation.total}</p>
                        <p className="mt-1 text-sm text-[#727272]">
                            {reservation.billed_days} billed {reservation.billed_days === 1 ? 'day' : 'days'} at KD {reservation.daily_rate}
                            {reservation.lines.length > 0 ? ` · extras KD ${reservation.extras_total}` : ''} · VAT KD {reservation.vat}
                        </p>
                        <dl className="mt-6 grid gap-4 text-sm text-[#393b3a] sm:grid-cols-2">
                            <div>
                                <dt className="text-xs text-[#727272]">Vehicle</dt>
                                <dd>{reservation.vehicle}</dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#727272]">Pickup</dt>
                                <dd>
                                    {reservation.location}
                                    <span className="mt-1 block">{reservation.pickup_at}</span>
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#727272]">Return</dt>
                                <dd>{reservation.return_at}</dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#727272]">Driver</dt>
                                <dd>
                                    {reservation.driver_name}
                                    <span className="mt-1 block">{reservation.driver_email}</span>
                                    <span className="block">{reservation.driver_mobile}</span>
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#727272]">Payment</dt>
                                <dd>{reservation.payment_method ? paymentLabels[reservation.payment_method] : ''}</dd>
                            </div>
                            {reservation.lines.length > 0 && (
                                <div>
                                    <dt className="text-xs text-[#727272]">Extras</dt>
                                    <dd>{reservation.lines.map((line) => line.name).join(', ')}</dd>
                                </div>
                            )}
                        </dl>
                        <Link href="/reserve" className="mt-8 inline-flex h-11 items-center rounded-md bg-[#22448a] px-5 text-sm font-medium text-white">
                            Reserve another car
                        </Link>
                    </div>
                ) : (
                    <div className="rounded-3xl border border-dashed border-[#d8d8d8] px-6 py-16 text-center">
                        <h1 className="text-3xl font-medium text-[#121315] [font-family:'Clash_Display',sans-serif]">No reservation in this browser</h1>
                        <p className="mt-3 text-sm text-[#727272]">A reference from somewhere else does not open the booking here.</p>
                        <Link href="/reserve" className="mt-6 inline-flex h-11 items-center rounded-md bg-[#22448a] px-5 text-sm font-medium text-white">
                            Choose a vehicle
                        </Link>
                    </div>
                )}
            </section>
        </>
    );
}
