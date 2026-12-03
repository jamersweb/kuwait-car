import { Head, useForm } from '@inertiajs/react';
import { Car, Percent, Shield, Wrench, type LucideIcon } from 'lucide-react';
import type { FormEvent } from 'react';
import { VehicleCard, type VehicleCardData } from '@/components/vehicle-card';
import { useAcknowledgement } from '@/hooks/use-acknowledgement';

const points: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: Percent, title: 'Up to a year', text: 'Terms of 1, 3, 6, or 12 months.' },
    { icon: Wrench, title: 'Desk follow-up', text: 'Staff read the request. No car is held.' },
    { icon: Car, title: 'Monthly rate', text: 'Only cars with a monthly price are listed.' },
    { icon: Shield, title: 'No charge here', text: 'The page stores a request, not a payment.' },
];

export default function Monthly({ vehicles }: { vehicles: VehicleCardData[] }) {
    return (
        <>
            <Head title="Monthly Rental" />
            <section className="relative flex min-h-[460px] items-center justify-center bg-[#0e141b]">
                <img src="/images/brand/hero-monthly.jpg" alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-[#0e141b]/60" />
                <div className="relative px-4 text-center text-white">
                    <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
                        Drive More, Pay Less
                        <span className="block">Monthly</span>
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/80">
                        A monthly car is a request to the desk. It does not reserve the vehicle.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <a href="#monthly-cars" className="inline-flex h-11 items-center rounded-md bg-[#204395] px-5 text-sm">Explore Monthly Fleet</a>
                        <a href="#monthly-request" className="inline-flex h-11 items-center rounded-md border border-white/70 px-5 text-sm">Request a monthly car</a>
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
            <section id="monthly-cars" className="mx-auto max-w-7xl px-4 pb-16">
                <h2 className="text-3xl font-semibold text-[#1a2744]">Available Monthly Cars</h2>
                <p className="mt-2 text-sm text-slate-500">A monthly request does not hold the car.</p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {vehicles.map((vehicle) => (
                        <VehicleCard key={vehicle.id} vehicle={vehicle} rate="monthly" href="#monthly-request" />
                    ))}
                </div>
            </section>
            <MonthlyRequest vehicles={vehicles} />
        </>
    );
}

function MonthlyRequest({ vehicles }: { vehicles: VehicleCardData[] }) {
    const form = useForm({
        name: '',
        email: '',
        mobile: '',
        vehicle_id: '',
        start_month: '',
        term: '6',
        message: '',
    });
    const note = useAcknowledgement('monthly');

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/monthly-rental');
    }

    if (note) {
        return (
            <section id="monthly-request" className="mx-auto max-w-3xl px-4 pb-16">
                <p className="rounded-xl bg-[#eef3fb] p-6 text-sm text-[#1a2744]">{note}</p>
            </section>
        );
    }

    return (
        <section id="monthly-request" className="mx-auto max-w-3xl px-4 pb-16">
            <h2 className="text-3xl font-semibold text-[#1a2744]">Monthly request</h2>
            <p className="mt-2 text-sm text-slate-500">The desk stores this. No car is held and nothing is charged.</p>
            <form className="mt-6 grid gap-4 rounded-2xl bg-white p-6 shadow-sm" onSubmit={submit}>
                <Field label="Name" value={form.data.name} onChange={(value) => form.setData('name', value)} error={form.errors.name} />
                <Field label="Email" type="email" value={form.data.email} onChange={(value) => form.setData('email', value)} error={form.errors.email} />
                <Field label="Mobile" value={form.data.mobile} onChange={(value) => form.setData('mobile', value)} error={form.errors.mobile} />
                <label className="grid gap-1 text-sm">
                    Vehicle (optional)
                    <select className="h-11 rounded-md border border-slate-200 px-3" value={form.data.vehicle_id} onChange={(event) => form.setData('vehicle_id', event.target.value)}>
                        <option value="">No preference</option>
                        {vehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.name}</option>)}
                    </select>
                </label>
                <Field label="Start month" type="month" value={form.data.start_month} onChange={(value) => form.setData('start_month', value)} error={form.errors.start_month} />
                <label className="grid gap-1 text-sm">
                    Term
                    <select className="h-11 rounded-md border border-slate-200 px-3" value={form.data.term} onChange={(event) => form.setData('term', event.target.value)}>
                        <option value="1">1 month</option>
                        <option value="3">3 months</option>
                        <option value="6">6 months</option>
                        <option value="12">12 months</option>
                    </select>
                </label>
                <label className="grid gap-1 text-sm">
                    Message (optional)
                    <textarea className="min-h-28 rounded-md border border-slate-200 px-3 py-2" value={form.data.message} onChange={(event) => form.setData('message', event.target.value)} />
                </label>
                <button type="submit" disabled={form.processing} className="h-11 rounded-md bg-[#204395] text-sm text-white">Send request</button>
            </form>
        </section>
    );
}

function Field({ label, value, onChange, error, type = 'text' }: { label: string; value: string; onChange: (value: string) => void; error?: string; type?: string }) {
    return (
        <label className="grid gap-1 text-sm">
            {label}
            <input className="h-11 rounded-md border border-slate-200 px-3" type={type} value={value} onChange={(event) => onChange(event.target.value)} />
            {error && <span className="text-red-600">{error}</span>}
        </label>
    );
}
