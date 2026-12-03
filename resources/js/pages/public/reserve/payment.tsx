import { Head, useForm } from '@inertiajs/react';
import { primaryButton, QuoteCard, WizardFrame, type QuoteData } from '@/pages/public/reserve/frame';

const methods = [
    { id: 'knet', title: 'KNET', text: 'Recorded for the desk. This site does not open a payment page.' },
    { id: 'credit_card', title: 'Credit card', text: 'Recorded for the desk. The card is not charged here.' },
    { id: 'pay_at_handover', title: 'Pay at handover', text: 'Pay when the car is collected.' },
];

export default function PaymentStep({ paymentMethod, quote, vehicle }: { paymentMethod: string | null; quote: QuoteData | null; vehicle: string | null }) {
    const form = useForm({ payment_method: paymentMethod ?? 'pay_at_handover' });

    return (
        <>
            <Head title="Payment" />
            <WizardFrame step={4} title="Payment" lede={vehicle ? `How ${vehicle} will be settled. Safe demo reservation: nothing is charged.` : 'Safe demo reservation: nothing is charged.'}>
                <form
                    className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]"
                    onSubmit={(event) => {
                        event.preventDefault();
                        form.post('/reserve/payment');
                    }}
                >
                    <div className="grid gap-3">
                        {methods.map((method) => (
                            <label key={method.id} className={`cursor-pointer rounded-2xl border px-4 py-4 ${form.data.payment_method === method.id ? 'border-[#22448a] bg-[#eff6ff]' : 'border-[#d8d8d8] bg-white'}`}>
                                <span className="flex items-center gap-3">
                                    <input type="radio" name="payment_method" value={method.id} checked={form.data.payment_method === method.id} onChange={() => form.setData('payment_method', method.id)} className="accent-[#22448a]" />
                                    <span className="text-sm font-medium text-[#1f2021]">{method.title}</span>
                                </span>
                                <span className="mt-1 block pl-7 text-sm text-[#727272]">{method.text}</span>
                            </label>
                        ))}
                        <button type="submit" className={primaryButton} disabled={form.processing}>
                            Review the total
                        </button>
                    </div>
                    {quote && <QuoteCard quote={quote} />}
                </form>
            </WizardFrame>
        </>
    );
}
