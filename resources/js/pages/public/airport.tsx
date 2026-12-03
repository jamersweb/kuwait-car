import { Head } from '@inertiajs/react';
import { Clock, MapPin, Plane, Shield, UserRound, type LucideIcon } from 'lucide-react';

const points: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: Plane, title: 'Airport pickup', text: 'Kuwait International Airport is the pickup point.' },
    { icon: Shield, title: 'Luggage assistance', text: 'The desk meets the flight with the car.' },
    { icon: UserRound, title: 'VIP meet & greet', text: 'Add a flight number if you have one.' },
    { icon: Clock, title: '24/7 availability', text: 'The desk phone answers day and night.' },
    { icon: MapPin, title: 'Fleet & city handover', text: 'Airport and daily rental share one wizard.' },
];

export default function Airport() {
    return (
        <>
            <Head title="Airport Pickup" />
            <section className="relative flex min-h-[560px] items-center justify-center bg-[#0e141b]">
                <img src="/images/brand/hero-cars.jpg" alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-[#0e141b]/60" />
                <div className="relative w-full max-w-xl px-4 text-center text-white">
                    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                        Your Car Ready
                        <span className="mt-1 block text-[#c6f54a]">When You Land</span>
                    </h1>
                    <p className="mt-3 text-sm leading-6 text-white/85">
                        The reservation starts with Kuwait International Airport already chosen.
                    </p>
                    <form action="/reserve" method="get" className="mt-6 rounded-xl bg-white p-5 text-left text-[#1a2744] shadow-xl">
                        <div className="grid gap-3 sm:grid-cols-2">
                            <label className="grid gap-1 text-[11px] tracking-wide text-slate-500 uppercase">
                                Pickup
                                <span className="flex h-11 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm normal-case text-[#1a2744]">
                                    <Plane className="size-4 text-[#204395]" />
                                    Kuwait International Airport
                                </span>
                            </label>
                            <label className="grid gap-1 text-[11px] tracking-wide text-slate-500 uppercase">
                                Flight number
                                <input name="flight" className="h-11 rounded-lg border border-slate-200 px-3 text-sm normal-case" placeholder="Optional" />
                            </label>
                        </div>
                        <input type="hidden" name="location" value="airport" />
                        <button type="submit" className="mt-4 flex h-11 w-full items-center justify-center rounded-md bg-[#204395] text-sm font-medium text-white">
                            Continue to vehicle
                        </button>
                    </form>
                </div>
            </section>
            <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
                {points.map((point) => (
                    <article key={point.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <span className="grid size-11 place-items-center rounded-xl bg-[#eef3fb] text-[#204395]">
                            <point.icon className="size-5" />
                        </span>
                        <h2 className="mt-4 text-sm font-semibold">{point.title}</h2>
                        <p className="mt-1 text-sm leading-6 text-slate-500">{point.text}</p>
                    </article>
                ))}
            </section>
            <section className="bg-[#f7f8fb] px-4 py-16">
                <div className="mx-auto max-w-6xl">
                    <h2 className="text-center text-3xl font-semibold text-[#1a2744]">How Airport Delivery Works</h2>
                    <p className="mt-2 text-center text-sm text-slate-500">Three steps, then the desk meets the flight.</p>
                    <div className="mt-8 grid gap-4 md:grid-cols-3">
                        {[
                            ['01', 'Book your vehicle', 'Choose the car, the dates, and the airport pickup.'],
                            ['02', 'Share flight details', 'The flight number is optional. Name, email, and mobile are required.'],
                            ['03', 'Collect the car', 'The desk checks the ID in person. This site does not charge the card.'],
                        ].map(([step, title, text]) => (
                            <article key={step} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                                <p className="text-sm font-semibold text-[#204395]">{step}</p>
                                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
