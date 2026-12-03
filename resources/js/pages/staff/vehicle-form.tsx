import { Head, Link, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { control, Field, primaryButton, quietButton } from '@/components/staff/desk';
import { knownFleetPhoto } from '@/lib/fleet-photos';

type Vehicle = {
    id: number;
    name: string;
    category: string;
    transmission: string;
    seats: number;
    fuel: string;
    subtitle: string;
    daily_rate: string;
    monthly_rate: string | null;
    quantity: number;
    photo_url: string | null;
};

export default function VehicleForm({
    vehicle,
    categories,
    floor,
}: {
    vehicle: Vehicle | null;
    categories: string[];
    floor: number;
}) {
    const form = useForm({
        name: vehicle?.name ?? '',
        category: vehicle?.category ?? categories[0] ?? '',
        transmission: vehicle?.transmission ?? 'Automatic',
        seats: vehicle?.seats ?? 5,
        fuel: vehicle?.fuel ?? 'Petrol',
        subtitle: vehicle?.subtitle ?? '',
        daily_rate: vehicle?.daily_rate ?? '',
        monthly_rate: vehicle?.monthly_rate ?? '',
        quantity: vehicle?.quantity ?? 1,
        photo: null as File | null,
    });
    const [preview, setPreview] = useState<string | null>(vehicle?.photo_url ?? null);
    const picture = preview ?? knownFleetPhoto(form.data.name);

    function submit(event: FormEvent) {
        event.preventDefault();
        if (vehicle) {
            form.transform((data) => ({ ...data, _method: 'put' }));
            form.post(`/staff/cars/${vehicle.id}`, { forceFormData: true });
            return;
        }
        form.post('/staff/cars', { forceFormData: true });
    }

    return (
        <>
            <Head title={vehicle ? vehicle.name : 'Add a car'} />
            <form className="desk-rise" onSubmit={submit}>
                <header className="flex flex-wrap items-end justify-between gap-4 px-6 py-7 lg:px-10">
                    <div>
                        <Link href="/staff/cars" className="text-sm text-[#22448a]">Cars</Link>
                        <h1 className="mt-2 text-[32px] leading-none font-semibold tracking-tight text-[#12141a]">
                            {vehicle ? vehicle.name : 'New car'}
                        </h1>
                    </div>
                    <div className="flex gap-2">
                        <Link href="/staff/cars" className={quietButton}>Cancel</Link>
                        <button type="submit" disabled={form.processing} className={primaryButton}>Save car</button>
                    </div>
                </header>

                <div className="grid items-start gap-10 px-6 pb-16 lg:grid-cols-[minmax(280px,420px)_minmax(0,1fr)] lg:px-10">
                    <div>
                        <div className="overflow-hidden rounded-2xl bg-[#0f141c]">
                            {picture ? (
                                <img src={picture} alt="" className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-[1.03]" />
                            ) : (
                                <div className="grid aspect-[4/3] place-items-center text-sm text-white/70">Add a photo</div>
                            )}
                        </div>
                        <label className={`${quietButton} mt-4 cursor-pointer border border-black/10`}>
                            {picture ? 'Replace photo' : 'Choose photo'}
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                className="sr-only"
                                onChange={(event) => {
                                    const file = event.target.files?.[0] ?? null;
                                    form.setData('photo', file);
                                    setPreview(file ? URL.createObjectURL(file) : vehicle?.photo_url ?? null);
                                }}
                            />
                        </label>
                        <p className="mt-2 text-sm text-[#667085]">JPEG, PNG, or WebP.</p>
                        {form.errors.photo && <p className="mt-2 text-sm text-[#9b2c2c]">{form.errors.photo}</p>}
                    </div>

                    <div className="grid gap-10">
                        <section>
                            <h2 className="text-sm font-medium text-[#12141a]">Identity</h2>
                            <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                <Field label="Name" error={form.errors.name}>
                                    <input className={control} value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} />
                                </Field>
                                <Field label="Subtitle">
                                    <input className={control} value={form.data.subtitle} onChange={(event) => form.setData('subtitle', event.target.value)} />
                                </Field>
                                <Field label="Category">
                                    <select className={control} value={form.data.category} onChange={(event) => form.setData('category', event.target.value)}>
                                        {categories.map((category) => <option key={category}>{category}</option>)}
                                    </select>
                                </Field>
                                <Field label="Transmission">
                                    <select className={control} value={form.data.transmission} onChange={(event) => form.setData('transmission', event.target.value)}>
                                        <option>Automatic</option>
                                        <option>Manual</option>
                                    </select>
                                </Field>
                                <Field label="Seats">
                                    <input className={control} type="number" value={form.data.seats} onChange={(event) => form.setData('seats', Number(event.target.value))} />
                                </Field>
                                <Field label="Fuel">
                                    <input className={control} value={form.data.fuel} onChange={(event) => form.setData('fuel', event.target.value)} />
                                </Field>
                            </div>
                        </section>

                        <section className="border-t border-black/8 pt-8">
                            <h2 className="text-sm font-medium text-[#12141a]">Rates</h2>
                            <p className="mt-1 text-sm text-[#667085]">A rate change leaves stored reservations as they were.</p>
                            <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                <Field label="Daily rate (KD)" error={form.errors.daily_rate}>
                                    <input className={control} value={form.data.daily_rate} onChange={(event) => form.setData('daily_rate', event.target.value)} />
                                </Field>
                                <Field label="Monthly rate (KD)" error={form.errors.monthly_rate}>
                                    <input className={control} value={form.data.monthly_rate ?? ''} onChange={(event) => form.setData('monthly_rate', event.target.value)} />
                                </Field>
                            </div>
                        </section>

                        <section className="border-t border-black/8 pt-8">
                            <h2 className="text-sm font-medium text-[#12141a]">Availability</h2>
                            <p className="mt-1 text-sm text-[#667085]">Quantity cannot go below {floor}. Zero hides the car from the public list.</p>
                            <div className="mt-4 max-w-xs">
                                <Field label="Quantity" error={form.errors.quantity}>
                                    <input className={control} type="number" min={floor} value={form.data.quantity} onChange={(event) => form.setData('quantity', Number(event.target.value))} />
                                </Field>
                            </div>
                        </section>
                    </div>
                </div>
            </form>
        </>
    );
}
