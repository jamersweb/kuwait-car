import type { ReactNode } from 'react';

export function DeskPage({
    title,
    note,
    action,
    children,
}: {
    title: string;
    note?: string;
    action?: ReactNode;
    children: ReactNode;
}) {
    return (
        <div className="desk-rise px-6 py-7 lg:px-10 lg:py-9">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-[28px] leading-none font-semibold tracking-tight text-[#12141a]">{title}</h1>
                    {note && <p className="mt-2 max-w-xl text-sm leading-6 text-[#667085]">{note}</p>}
                </div>
                {action}
            </header>
            <div className="mt-8">{children}</div>
        </div>
    );
}

export function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <label className="grid gap-1.5">
            <span className="text-[11px] font-medium tracking-[0.14em] text-[#667085] uppercase">{label}</span>
            {children}
            {error && <span className="text-sm text-[#9b2c2c]">{error}</span>}
        </label>
    );
}

export function Status({ value }: { value: string }) {
    const confirmed = value === 'confirmed';

    return (
        <span className={`inline-flex h-6 items-center rounded-full px-2.5 text-xs font-medium ${confirmed ? 'bg-[#e7eefb] text-[#22448a]' : 'bg-[#f1f2f4] text-[#667085]'}`}>
            {value}
        </span>
    );
}

export const control =
    'h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm text-[#12141a] outline-none transition duration-200 focus:border-[#22448a] focus:ring-4 focus:ring-[#22448a]/10';

export const primaryButton =
    'inline-flex h-11 items-center justify-center rounded-full bg-[#22448a] px-5 text-sm font-medium text-white transition duration-200 hover:bg-[#1b3874] active:scale-[0.98] disabled:opacity-60';

export const quietButton =
    'inline-flex h-10 items-center justify-center rounded-full px-3 text-sm text-[#22448a] transition duration-200 hover:bg-[#eef3fb]';

export const rowLink = 'transition-colors duration-200 hover:bg-[#f4f7fc]';
