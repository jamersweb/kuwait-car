import { Head, useForm } from '@inertiajs/react';
import { BadgeCheck, Shield, UserRound, Wrench, type LucideIcon } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { VehicleCard, type VehicleCardData } from '@/components/vehicle-card';
import { useAcknowledgement } from '@/hooks/use-acknowledgement';

const points: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: BadgeCheck, title: 'Flexible contracts', text: 'The desk quotes the term after it has the company details.' },
    { icon: UserRound, title: 'Dedicated account', text: 'One contact name, phone, and email on the request.' },
    { icon: Wrench, title: 'Fleet size', text: 'Tell us how many cars, from one upward.' },
    { icon: Shield, title: 'Vehicle type', text: 'Economy through luxury, including vans and pickups.' },
];

export default function Corporate({ vehicles, categories }: { vehicles: VehicleCardData[]; categories: string[] }) {
    const filters = useMemo(
        () => ['All', ...Array.from(new Set(vehicles.map((vehicle) => vehicle.category)))],
        [vehicles],
    );
    const [category, setCategory] = useState('All');
    const shown = category === 'All' ? vehicles : vehicles.filter((vehicle) => vehicle.category === category);

    return (
        <>
            <Head title="Corporate & Fleet" />
            <section className="relative flex min-h-[480px] items-center justify-center bg-[#0e141b]">
                <img src="/images/brand/hero-home.jpg" alt="" className="absolute inset-0 size-full object-cover object-center" />
                <div className="absolute inset-0 bg-[#0e141b]/50" />
                <div className="relative px-4 text-center text-white">
                    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                        Fleet Solutions
                        <span className="block">for Your Business</span>
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/85">
                        A quote needs the company, a contact, a fleet size, and the vehicle type. It does not reserve a car.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <a href="#quote" className="inline-flex h-11 items-center rounded-md bg-[#204395] px-5 text-sm">Request a Quote</a>
                        <a href="tel:+96522008899" className="inline-flex h-11 items-center rounded-md bg-black px-5 text-sm">Call Fleet Desk</a>
                    </div>
                </div>
            </section>
            <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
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
            <section className="mx-auto max-w-7xl px-4 pb-16">
                <h2 className="text-3xl font-semibold text-[#1a2744]">Vehicles for Every Business Need</h2>
                <p className="mt-2 text-sm text-slate-500">The same listed fleet. A company quote does not hold one of them.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                    {filters.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => setCategory(item)}
                            className={`h-9 rounded-md px-3 text-sm ${category === item ? 'bg-[#204395] text-white' : 'bg-slate-100 text-slate-600'}`}
                        >
                            {item}
                        </button>
                    ))}
                </div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {shown.map((vehicle) => (
                        <VehicleCard key={vehicle.id} vehicle={vehicle} href="#quote" action="Request a Quote" />
                    ))}
                </div>
            </section>
            <QuoteForm categories={categories} />
        </>
    );
}

function QuoteForm({ categories }: { categories: string[] }) {
    const form = useForm({
        company: '',
        contact_name: '',
        phone: '',
        email: '',
        fleet_size: '1',
        vehicle_type: categories[0] ?? '',
        message: '',
    });
    const note = useAcknowledgement('quote');

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/corporate');
    }

    if (note) {
        return (
            <section id="quote" className="mx-auto max-w-3xl px-4 pb-16">
                <p className="rounded-xl bg-[#eef3fb] p-6 text-sm text-[#1a2744]">{note}</p>
            </section>
        );
    }

    const field = 'h-11 rounded-md border border-slate-200 px-3 text-sm';

    return (
        <section id="quote" className="mx-auto max-w-3xl px-4 pb-16">
            <h2 className="text-3xl font-semibold text-[#1a2744]">Request a quote</h2>
            <form className="mt-6 grid gap-4 rounded-2xl bg-white p-6 shadow-sm" onSubmit={submit}>
                <label className="grid gap-1 text-sm">Company<input className={field} value={form.data.company} onChange={(event) => form.setData('company', event.target.value)} />{form.errors.company && <span className="text-red-600">{form.errors.company}</span>}</label>
                <label className="grid gap-1 text-sm">Contact name<input className={field} value={form.data.contact_name} onChange={(event) => form.setData('contact_name', event.target.value)} /></label>
                <label className="grid gap-1 text-sm">Phone<input className={field} value={form.data.phone} onChange={(event) => form.setData('phone', event.target.value)} /></label>
                <label className="grid gap-1 text-sm">Email<input className={field} type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} /></label>
                <label className="grid gap-1 text-sm">Fleet size<input className={field} type="number" min={1} value={form.data.fleet_size} onChange={(event) => form.setData('fleet_size', event.target.value)} />{form.errors.fleet_size && <span className="text-red-600">{form.errors.fleet_size}</span>}</label>
                <label className="grid gap-1 text-sm">
                    Vehicle type
                    <select className={field} value={form.data.vehicle_type} onChange={(event) => form.setData('vehicle_type', event.target.value)}>
                        {categories.map((category) => <option key={category}>{category}</option>)}
                    </select>
                </label>
                <label className="grid gap-1 text-sm">Message (optional)<textarea className="min-h-28 rounded-md border border-slate-200 px-3 py-2 text-sm" value={form.data.message} onChange={(event) => form.setData('message', event.target.value)} /></label>
                <button type="submit" disabled={form.processing} className="h-11 rounded-md bg-[#204395] text-sm text-white">Send quote</button>
            </form>
        </section>
    );
}
