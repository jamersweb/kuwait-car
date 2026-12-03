import { Head, Link } from '@inertiajs/react';

const stats = [
    ['85+', 'Models in the fleet story'],
    ['20+', 'Company accounts'],
    ['120+', 'Daily movements'],
    ['24/7', 'Desk hours'],
];

export default function About() {
    return (
        <>
            <Head title="About" />
            <section className="relative flex min-h-[440px] items-center justify-center bg-[#0e141b]">
                <img src="/images/brand/hero-about.jpg" alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-[#0e141b]/60" />
                <div className="relative max-w-3xl px-4 text-center text-white">
                    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Driven by Passion, Defined by Excellence</h1>
                    <p className="mt-4 text-sm leading-6 text-white/85">
                        AI Rental keeps luxury and fleet cars on the road in Kuwait, from the airport and from the city flagship.
                    </p>
                </div>
            </section>
            <section className="bg-[#204395] text-white">
                <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 text-center md:grid-cols-4">
                    {stats.map(([value, label]) => (
                        <div key={label}>
                            <dt className="text-4xl font-semibold">{value}</dt>
                            <dd className="mt-1 text-xs text-white/80">{label}</dd>
                        </div>
                    ))}
                </dl>
            </section>
            <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
                <div className="grid grid-cols-2 gap-4">
                    <img src="/images/brand/car-lexus.jpg" alt="SUV from the fleet" className="h-72 w-full rounded-2xl object-cover" />
                    <img src="/images/brand/car-sports.jpg" alt="Sports car from the fleet" className="mt-10 h-56 w-full rounded-2xl object-cover" />
                </div>
                <div>
                    <p className="text-xs tracking-[0.18em] text-[#204395] uppercase">About AI Rental</p>
                    <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#1a2744]">
                        Kuwait's Premier Destination for Luxury & Fleet Mobility
                    </h2>
                    <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
                        <p>Guests reserve a daily car or an airport pickup and leave with a booking reference. Monthly hire and corporate fleets are requests. A person at the desk confirms the car.</p>
                        <p>Cars leave from Kuwait International Airport and from the Kuwait City flagship. Call +965 2200 8899. Payment on this site records a method and does not charge the card.</p>
                    </div>
                    <Link href="/cars" className="mt-6 inline-flex h-11 items-center rounded-md bg-[#204395] px-5 text-sm text-white">Browse Current Fleet</Link>
                </div>
            </section>
        </>
    );
}
