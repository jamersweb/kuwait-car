import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { home } from '@/routes';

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
    { label: 'Daily rental', href: '/cars' },
    { label: 'Monthly rental', href: '/monthly-rental' },
    { label: 'Corporate & fleet', href: '/corporate' },
    { label: 'Airport pickup', href: '/airport-pickup' },
] as const;

const usefulLinks = [
    { label: 'Home', href: '/' },
    { label: 'Cars', href: '/cars' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
] as const;

function currentPath(url: string): string {
    return url.split('?')[0] ?? '/';
}

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { url } = usePage();
    const path = currentPath(url);
    const [open, setOpen] = useState(false);

    return (
        <div className="flex min-h-svh flex-col bg-[#f6f3ee] text-[#14181f]">
            <header className="sticky top-0 z-40 border-b border-[#e4ddd2] bg-[#f6f3ee]/95 backdrop-blur-sm">
                <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
                    <Link
                        href={home()}
                        className="flex items-center gap-2.5"
                        aria-label="AIT Car Rental Co"
                    >
                        <span className="grid size-9 place-items-center rounded-sm bg-[#142033] text-[11px] font-semibold tracking-[0.14em] text-[#f3e6c8]">
                            AIT
                        </span>
                        <span className="leading-tight">
                            <span className="block text-[11px] font-semibold tracking-[0.12em] sm:text-[13px] sm:tracking-[0.16em]">
                                AIT CAR RENTAL CO
                            </span>
                        </span>
                    </Link>

                    <nav
                        className="ml-auto hidden items-center gap-5 lg:flex"
                        aria-label="Primary"
                    >
                        {destinations.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={
                                    path === item.href
                                        ? 'text-sm text-[#142033]'
                                        : 'text-sm text-[#5c6570] hover:text-[#142033]'
                                }
                                aria-current={
                                    path === item.href ? 'page' : undefined
                                }
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="ml-auto flex items-center gap-3 lg:ml-4">
                        <span
                            className="hidden text-sm text-[#5c6570] sm:inline"
                            data-test="locale-label"
                        >
                            Eng
                        </span>
                        <a
                            href="tel:+96522008899"
                            className="hidden text-right leading-tight lg:block"
                        >
                            <span className="block text-[11px] tracking-wide text-[#5c6570] uppercase">
                                Kuwait 24/7
                            </span>
                            <span className="text-sm font-medium">
                                +965 2200 8899
                            </span>
                        </a>
                        <Link
                            href="/reserve"
                            className="inline-flex h-9 items-center rounded-sm bg-[#142033] px-3.5 text-sm font-medium text-[#f6f3ee] hover:bg-[#24344d]"
                        >
                            Book Now
                        </Link>
                        <button
                            type="button"
                            className="inline-flex h-9 items-center px-1 text-sm lg:hidden"
                            aria-expanded={open}
                            aria-controls="public-menu"
                            onClick={() => setOpen((value) => !value)}
                        >
                            {open ? 'Close' : 'Menu'}
                        </button>
                    </div>
                </div>

                {open && (
                    <nav
                        id="public-menu"
                        className="border-t border-[#e4ddd2] px-4 py-3 lg:hidden"
                        aria-label="Primary"
                    >
                        <ul className="grid gap-1">
                            {destinations.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="block py-2 text-sm"
                                        onClick={() => setOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                            <li className="flex items-center justify-between py-2 text-sm">
                                <span data-test="locale-label">Eng</span>
                                <a href="tel:+96522008899">+965 2200 8899</a>
                            </li>
                        </ul>
                    </nav>
                )}
            </header>

            <main className="flex-1">{children}</main>

            <footer className="bg-[#101820] text-[#d9d3c8]">
                <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
                    <div>
                        <p className="text-sm font-semibold tracking-[0.16em] text-[#f3e6c8]">
                            AIT CAR RENTAL CO
                        </p>
                        <p className="mt-3 max-w-xs text-sm leading-6 text-[#b7b1a6]">
                            Daily, monthly, and airport cars from Kuwait
                            International Airport and Kuwait City.
                        </p>
                    </div>
                    <div>
                        <p className="text-xs tracking-[0.16em] text-[#f3e6c8] uppercase">
                            Services
                        </p>
                        <ul className="mt-3 grid gap-2 text-sm">
                            {services.map((item) => (
                                <li key={item.href + item.label}>
                                    <Link
                                        href={item.href}
                                        className="text-[#d9d3c8] hover:text-white"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="text-xs tracking-[0.16em] text-[#f3e6c8] uppercase">
                            Useful links
                        </p>
                        <ul className="mt-3 grid gap-2 text-sm">
                            {usefulLinks.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="text-[#d9d3c8] hover:text-white"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="text-xs tracking-[0.16em] text-[#f3e6c8] uppercase">
                            Newsletter
                        </p>
                        <p className="mt-3 text-sm leading-6 text-[#b7b1a6]">
                            Fleet notes and airport hours, kept for the desk.
                        </p>
                        <p className="mt-6 text-xs tracking-[0.16em] text-[#f3e6c8] uppercase">
                            Social
                        </p>
                        <ul className="mt-3 flex gap-3 text-sm text-[#d9d3c8]">
                            {['Facebook', 'Instagram', 'X', 'WhatsApp'].map(
                                (name) => (
                                    <li key={name}>
                                        <span>{name}</span>
                                    </li>
                                ),
                            )}
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/10">
                    <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 text-xs text-[#b7b1a6] sm:flex-row sm:justify-between sm:px-6">
                        <p>© 2026 AI Rental</p>
                        <p>Powered by Acusync Technologies</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
