import { Head } from '@inertiajs/react';

export default function Corporate() {
    return (
        <>
            <Head title="Corporate & Fleet" />
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
                <h1 className="text-4xl font-semibold tracking-tight text-[#142033]">
                    Corporate & fleet
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-[#5c6570]">
                    AI Rental supplies cars for companies in Kuwait City and
                    at the airport. A quote needs the company, a contact, a
                    fleet size, and the vehicle type. The desk follows up.
                    This page does not reserve a car.
                </p>
            </section>
        </>
    );
}
