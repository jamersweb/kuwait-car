import { Head, Link } from '@inertiajs/react';

export default function About() {
    return (
        <>
            <Head title="About" />
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
                <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-[#142033] sm:text-5xl">
                    Driven by passion, defined by the cars on the desk
                </h1>
                <div className="mt-8 max-w-2xl space-y-4 text-base leading-7 text-[#5c6570]">
                    <p>
                        AI Rental is a Kuwait car rental desk. Guests reserve a
                        daily car or an airport pickup, and they leave with a
                        booking reference. Monthly hire and corporate fleets
                        are requests. A person at the desk confirms the car.
                    </p>
                    <p>
                        Cars leave from Kuwait International Airport and from
                        the Kuwait City flagship. The desk is open 24 hours.
                        Call +965 2200 8899. Payment on this site records a
                        method and does not charge the card.
                    </p>
                </div>
                <Link href="/cars" className="mt-8 inline-flex h-11 items-center rounded-sm bg-[#142033] px-5 text-sm text-[#f6f3ee]">
                    Browse the fleet
                </Link>
            </section>
        </>
    );
}
