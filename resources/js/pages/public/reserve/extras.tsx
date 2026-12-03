import { Head, useForm } from '@inertiajs/react';
import { primaryButton, QuoteCard, WizardFrame, type QuoteData } from '@/pages/public/reserve/frame';

type Extra = { id: number; code: string; name: string; daily_price: string };

export default function ExtrasStep({ extras, selected, quote, vehicle }: { extras: Extra[]; selected: number[]; quote: QuoteData | null; vehicle: string | null }) {
    const form = useForm({ extra_ids: selected });

    function toggle(id: number) {
        const next = form.data.extra_ids.includes(id) ? form.data.extra_ids.filter((current) => current !== id) : [...form.data.extra_ids, id];
        form.setData('extra_ids', next);
    }

    return (
        <>
            <Head title="Extras" />
            <WizardFrame step={3} title="Extras" lede={vehicle ? `Add-ons for the ${vehicle}. Each one is a daily price, on or off.` : 'Add-ons are daily prices, on or off.'}>
                <form
                    className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]"
                    onSubmit={(event) => {
                        event.preventDefault();
                        form.post('/reserve/extras');
                    }}
                >
                    <div className="grid gap-3">
                        {extras.map((extra) => {
                            const on = form.data.extra_ids.includes(extra.id);

                            return (
                                <label key={extra.id} className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-4 ${on ? 'border-[#22448a] bg-[#eff6ff]' : 'border-[#d8d8d8] bg-white'}`}>
                                    <span>
                                        <span className="block text-sm font-medium text-[#1f2021]">{extra.name}</span>
                                        <span className="text-xs text-[#727272]">KD {extra.daily_price} per day</span>
                                    </span>
                                    <input type="checkbox" checked={on} onChange={() => toggle(extra.id)} className="size-4 accent-[#22448a]" />
                                </label>
                            );
                        })}
                        <button type="submit" className={primaryButton} disabled={form.processing}>
                            Continue to payment
                        </button>
                    </div>
                    {quote && <QuoteCard quote={quote} />}
                </form>
            </WizardFrame>
        </>
    );
}
