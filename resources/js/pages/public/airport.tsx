import { Head, Link } from '@inertiajs/react';

export default function Airport() {
    return (
        <>
            <Head title="Airport Pickup" />
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
                <p className="text-xs tracking-[0.18em] text-[#5c6570] uppercase">
                    Kuwait International Airport
                </p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#142033]">
                    Your car is waiting when you land
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-[#5c6570]">
                    Airport pickup uses the same reservation as a daily rental.
                    Kuwait International Airport is already the pickup point.
                    Add a flight number if you have one. The desk meets you
                    with the car.
                </p>
                <Link
                    href="/reserve"
                    className="mt-8 inline-flex h-11 items-center rounded-sm bg-[#142033] px-5 text-sm text-[#f6f3ee]"
                >
                    Book airport pickup
                </Link>
            </section>
        </>
    );
}
