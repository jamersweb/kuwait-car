import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

const steps = [
    { id: 1, label: 'Vehicle', href: '/reserve' },
    { id: 2, label: 'Trip', href: '/reserve/details' },
    { id: 3, label: 'Extras', href: '/reserve/extras' },
    { id: 4, label: 'Payment', href: '/reserve/payment' },
    { id: 5, label: 'Confirm', href: '/reserve/review' },
];

export type QuoteData = {
    base: string;
    extras_total: string;
    vat: string;
    total: string;
    billed_days: number;
    lines: { code: string; name: string; daily_price: string; line_total: string }[];
};

export function WizardFrame({ step, title, lede, children }: { step: number; title: string; lede: string; children: ReactNode }) {
    return (
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#22448a] uppercase">Reserve your vehicle</p>
            <h1 className="mt-2 text-4xl font-medium text-[#121315] [font-family:'Clash_Display',sans-serif]">{title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#727272]">{lede}</p>
            <ol className="mt-6 flex gap-2 overflow-x-auto pb-1">
                {steps.map((item) => {
                    const active = item.id === step;

                    return (
                        <li key={item.id} className="min-w-[7.5rem] flex-1">
                            <Link
                                href={item.href}
                                data-test={`wizard-step-${item.id}`}
                                className={`flex h-11 items-center gap-2 rounded-full border px-3 text-sm ${active ? 'border-[#22448a] bg-[#22448a] text-white' : 'border-[#d8d8d8] bg-white text-[#393b3a]'}`}
                            >
                                <span className={`grid size-6 place-items-center rounded-full text-xs ${active ? 'bg-white text-[#22448a]' : 'bg-[#eff6ff] text-[#22448a]'}`}>{item.id}</span>
                                {item.label}
                            </Link>
                        </li>
                    );
                })}
            </ol>
            <div className="mt-8">{children}</div>
        </section>
    );
}

export function QuoteCard({ quote }: { quote: QuoteData }) {
    return (
        <aside className="rounded-2xl border border-[#d8d8d8] bg-[#f8fafc] p-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#727272] uppercase">Server total</p>
            <p className="mt-2 text-3xl font-semibold text-[#22448a]" data-test="server-total">
                KD {quote.total}
            </p>
            <p className="mt-1 text-sm text-[#727272]">
                {quote.billed_days} billed {quote.billed_days === 1 ? 'day' : 'days'} · VAT KD {quote.vat}
            </p>
            <dl className="mt-4 space-y-2 text-sm text-[#393b3a]">
                <div className="flex justify-between gap-4">
                    <dt>Vehicle</dt>
                    <dd>KD {quote.base}</dd>
                </div>
                {quote.lines.map((line) => (
                    <div key={line.code} className="flex justify-between gap-4">
                        <dt>{line.name}</dt>
                        <dd>KD {line.line_total}</dd>
                    </div>
                ))}
            </dl>
            <p className="mt-4 text-xs leading-5 text-[#727272]">Safe demo reservation. Nothing is charged.</p>
        </aside>
    );
}

export const fieldClass = 'h-11 w-full rounded-lg border border-[#d8d8d8] bg-white px-3 text-sm text-[#1f2021] outline-none focus:border-[#22448a]';

export const primaryButton = 'inline-flex h-11 items-center justify-center rounded-md bg-[#22448a] px-5 text-sm font-medium text-white disabled:opacity-60';
