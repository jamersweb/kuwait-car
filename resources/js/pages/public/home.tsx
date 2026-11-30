import { Link } from '@inertiajs/react';
import { Head } from '@inertiajs/react';

export default function Home() {
    return (
        <>
            <Head title="Home" />
            <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-[#101820]">
                <div
                    className="absolute inset-0 bg-[radial-gradient(1200px_500px_at_80%_20%,rgba(212,168,92,0.28),transparent_55%),linear-gradient(180deg,#1c2a3d_0%,#101820_70%)]"
                    aria-hidden
                />
                <div className="relative mx-auto w-full max-w-6xl px-4 pt-16 pb-16 sm:px-6 sm:pb-24">
                    <p className="text-xs tracking-[0.22em] text-[#f3e6c8] uppercase">
                        Kuwait
                    </p>
                    <h1 className="mt-4 max-w-xl text-4xl leading-[1.05] font-semibold text-[#f6f3ee] sm:text-6xl">
                        Drive Your Dream Car Across Kuwait
                    </h1>
                    <p className="mt-5 max-w-md text-base leading-7 text-[#d9d3c8]">
                        Daily rental and airport pickup from one reservation.
                        Monthly hire and fleet quotes go to the desk.
                    </p>
                    <Link
                        href="/reserve"
                        className="mt-8 inline-flex h-11 items-center rounded-sm bg-[#f3e6c8] px-5 text-sm font-medium text-[#142033]"
                    >
                        Book Now
                    </Link>
                </div>
            </section>
        </>
    );
}
