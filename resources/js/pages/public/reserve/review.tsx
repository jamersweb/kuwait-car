import { Head, useForm } from '@inertiajs/react';
import { primaryButton, QuoteCard, WizardFrame, type QuoteData } from '@/pages/public/reserve/frame';

const paymentLabels: Record<string, string> = {
    knet: 'KNET',
    credit_card: 'Credit card',
    pay_at_handover: 'Pay at handover',
};

type Trip = {
    pickup_date: string;
    pickup_time: string;
    return_date: string;
    return_time: string;
    driver_name: string;
    driver_email: string;
    driver_mobile: string;
    driver_nationality: string;
    age_band: string;
    flight_number: string;
};

export default function ReviewStep({
    trip,
    location,
    vehicle,
    quote,
    paymentMethod,
}: {
    trip: Trip;
    location: string | null;
    vehicle: string | null;
    quote: QuoteData | null;
    paymentMethod: string | null;
}) {
    const form = useForm({});

    return (
        <>
            <Head title="Confirm reservation" />
            <WizardFrame step={5} title="Confirm the total" lede="The total below is calculated on the server. A figure sent from this page is ignored.">
                <form
                    className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]"
                    onSubmit={(event) => {
                        event.preventDefault();
                        form.post('/reserve/confirm');
                    }}
                >
                    <div className="rounded-2xl border border-[#d8d8d8] bg-white p-5 text-sm text-[#393b3a]">
                        <h2 className="text-lg font-medium text-[#1f2021] [font-family:'Clash_Display',sans-serif]">{vehicle}</h2>
                        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                            <div>
                                <dt className="text-xs text-[#727272]">Pickup</dt>
                                <dd>
                                    {location}
                                    <span className="mt-1 block">
                                        {trip.pickup_date} {trip.pickup_time}
                                    </span>
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#727272]">Return</dt>
                                <dd>
                                    {trip.return_date} {trip.return_time}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#727272]">Driver</dt>
                                <dd>
                                    {trip.driver_name}
                                    <span className="mt-1 block">{trip.driver_email}</span>
                                    <span className="block">{trip.driver_mobile}</span>
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#727272]">Nationality and age</dt>
                                <dd>
                                    {trip.driver_nationality}
                                    <span className="mt-1 block">{trip.age_band}</span>
                                    {trip.flight_number && <span className="block">Flight {trip.flight_number}</span>}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#727272]">Payment</dt>
                                <dd>{paymentMethod ? paymentLabels[paymentMethod] : ''}</dd>
                            </div>
                        </dl>
                        <button type="submit" className={`${primaryButton} mt-6`} disabled={form.processing} data-test="confirm-reservation">
                            Confirm reservation
                        </button>
                    </div>
                    {quote && <QuoteCard quote={quote} />}
                </form>
            </WizardFrame>
        </>
    );
}
