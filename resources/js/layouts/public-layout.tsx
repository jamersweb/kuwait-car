import { Link, useForm, usePage } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { useAcknowledgement } from '@/hooks/use-acknowledgement';

const destinations = [
    { label: 'Home', href: '/' },
    { label: 'Cars', href: '/cars' },
    { label: 'Monthly Rental', href: '/monthly-rental' },
    { label: 'Corporate & Fleet', href: '/corporate' },
    { label: 'Airport Pickup', href: '/airport-pickup' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
] as const;

const services = [
    { label: 'Luxury & Exotic Car Rental', href: '/cars' },
    { label: 'Commercial & Oil Sector Fleet', href: '/corporate' },
    { label: 'Kuwait Airport VIP Meet & Greet', href: '/airport-pickup' },
    { label: 'VIP Event & Wedding Vehicles', href: '/corporate' },
] as const;

const usefulLinks = [
    { label: 'Latest News', href: '/about' },
    { label: 'Careers', href: '/contact' },
    { label: 'General Inquiries', href: '/contact' },
    { label: 'Case Studies', href: '/corporate' },
] as const;

function pathOf(url: string): string {
    return url.split('?')[0] ?? '/';
}

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const path = pathOf(usePage().url);
    const [open, setOpen] = useState(false);
    const newsletter = useForm({ email: '' });
    const subscribed = useAcknowledgement('newsletter');

    function subscribe(event: FormEvent) {
        event.preventDefault();
        newsletter.post('/newsletter', { preserveScroll: true, onSuccess: () => newsletter.reset() });
    }

    return (
        <div className="flex min-h-svh flex-col bg-white text-[#1f2021] [font-family:'Plus_Jakarta_Sans',sans-serif]">
            <header className="sticky top-0 z-50 bg-white">
                <div className="mx-auto flex h-[73px] max-w-[1440px] items-center px-4 lg:px-[88px]">
                    <Link href="/" aria-label="AIT Car Rental Co" className="shrink-0">
                        <img src="/images/figma/logo.svg" alt="" width={73} height={53} />
                    </Link>
                    <nav className="ml-[106px] hidden items-center gap-5 xl:flex" aria-label="Primary">
                        {destinations.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={path === item.href ? 'page' : undefined}
                                className={`text-[16px] whitespace-nowrap ${path === item.href ? 'text-[#22448a]' : 'text-[#393b3a]'}`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                    <div className="ml-auto flex items-center gap-3">
                        <span
                            className="hidden h-6 items-center gap-1 rounded-[4px] border-[0.75px] border-[#393b3a] px-1.5 text-[12px] text-[#393b3a] sm:inline-flex"
                            data-test="locale-label"
                        >
                            <img src="/images/figma/icon-language.svg" alt="" width={16} height={16} />
                            Eng
                        </span>
                        <a href="tel:+96522008899" className="hidden items-center gap-2 lg:flex">
                            <span className="grid size-[25px] place-items-center rounded-full border-[0.75px] border-[#393b3a]">
                                <img src="/images/figma/icon-call.svg" alt="" width={12} height={12} />
                            </span>
                            <span className="text-[14px] leading-tight text-[#393b3a]">
                                <span className="block text-[#b9b9b9]">KUWAIT 24/7</span>
                                <span className="font-semibold">+965 2200 8899</span>
                            </span>
                        </a>
                        <Link
                            href="/reserve"
                            className="inline-flex h-10 w-[146px] items-center justify-center rounded-[4px] bg-[#22448a] text-[16px] text-white [font-family:Poppins,sans-serif]"
                        >
                            Book Now
                        </Link>
                        <button
                            type="button"
                            className="text-sm xl:hidden"
                            aria-expanded={open}
                            onClick={() => setOpen((value) => !value)}
                        >
                            {open ? 'Close' : 'Menu'}
                        </button>
                    </div>
                </div>
                {open && (
                    <nav className="border-t border-slate-100 px-4 py-3 xl:hidden" aria-label="Primary">
                        {destinations.map((item) => (
                            <Link key={item.href} href={item.href} className="block py-2 text-sm" onClick={() => setOpen(false)}>
                                {item.label}
                            </Link>
                        ))}
                        <div className="flex items-center justify-between py-2 text-sm">
                            <span data-test="locale-label">Eng</span>
                            <a href="tel:+96522008899">+965 2200 8899</a>
                        </div>
                    </nav>
                )}
            </header>

            <main className="flex-1">{children}</main>

            <footer className="bg-[#0f131a] text-white">
                <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-14 lg:grid-cols-[353px_1fr_180px_300px] lg:px-20">
                    <div>
                        <img src="/images/figma/logo-light.svg" alt="AIT Car Rental Co" width={83} height={61} />
                        <p className="mt-5 text-[16px] leading-[30px]">
                            Kuwait's premier luxury car rental company offering world-class supercars, executive sedans, and luxury SUVs. Instant KWI airport delivery, transparent KWD rates, and 24/7 dedicated VIP concierge.
                        </p>
                        <ul className="mt-6 flex items-center gap-6">
                            <li>
                                <span aria-label="Facebook">
                                    <svg width="10" height="16" viewBox="0 0 10 16" fill="white" aria-hidden="true"><path d="M6.4 16V8.7h2.4l.4-2.8H6.4V4.1c0-.8.2-1.4 1.4-1.4H9.3V.1C9 .1 8 .0 6.9 0 4.5 0 2.9 1.5 2.9 4v1.9H.5v2.8h2.4V16h3.5Z" /></svg>
                                </span>
                            </li>
                            <li>
                                <span aria-label="Instagram">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="4" stroke="white" strokeWidth="1.4" /><circle cx="8" cy="8" r="3.2" stroke="white" strokeWidth="1.4" /><circle cx="12" cy="4" r="0.8" fill="white" /></svg>
                                </span>
                            </li>
                            <li><img src="/images/figma/icon-x.svg" alt="" width={16} height={16} /></li>
                            <li>
                                <span aria-label="LinkedIn">
                                    <svg width="15" height="16" viewBox="0 0 15 16" fill="white" aria-hidden="true"><path d="M3.3 16H.2V5.3h3.1V16ZM1.8 3.8C.8 3.8 0 3 0 1.9 0 .8.8 0 1.8 0s1.7.8 1.7 1.9c0 1.1-.8 1.9-1.7 1.9ZM15 16h-3.1v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V16H5.1V5.3h3v1.5h.1c.4-.8 1.4-1.6 3-1.6 3.2 0 3.8 2.1 3.8 4.8V16Z" /></svg>
                                </span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <p className="text-[22px] leading-[30px] font-bold">Services</p>
                        <ul className="mt-6 grid gap-2.5 text-[16px] leading-[30px]">
                            {services.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="inline-flex items-center gap-4">
                                        <span className="text-[#22448a]">✓</span>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="text-[22px] leading-[30px] font-bold">Useful Link</p>
                        <ul className="mt-6 grid gap-2.5 text-[16px] leading-[30px]">
                            {usefulLinks.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="inline-flex items-center gap-4">
                                        <span className="text-[#22448a]">›</span>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="text-[22px] leading-[30px] font-bold">Subscribe Our Newsletter</p>
                        <p className="mt-6 text-[16px] leading-[30px]">
                            Corporate business typically refers to large-scale mansola it.
                        </p>
                        <form
                            className="mt-5 flex h-[58px] items-center rounded-full border border-white/20 bg-[#111214]"
                            onSubmit={subscribe}
                        >
                            <label className="sr-only" htmlFor="newsletter-email">Email</label>
                            <input
                                id="newsletter-email"
                                type="email"
                                placeholder={subscribed ?? 'Enter Email'}
                                value={newsletter.data.email}
                                onChange={(event) => newsletter.setData('email', event.target.value)}
                                className="w-full bg-transparent px-6 text-[16px] text-white outline-none placeholder:text-white"
                            />
                            <button type="submit" aria-label="Subscribe" className="grid size-[58px] shrink-0 place-items-center rounded-full bg-[#22448a]">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                    <path d="M1.5 8.2 14 2.2 9.2 14.2 7.4 8.9 1.5 8.2Z" stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </form>
                        {subscribed && <p className="mt-3 text-[16px]">{subscribed}</p>}
                    </div>
                </div>
                <div className="mx-auto max-w-[1440px] px-6 lg:px-20">
                    <div className="h-px bg-white/30" />
                    <div className="flex flex-col gap-2 py-4 text-[16px] leading-[30px] text-white/80 sm:flex-row sm:justify-between">
                        <p>© 2026 AI Rental. All Rights Reserved.</p>
                        <p>Powered byAcusync Technologies</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
