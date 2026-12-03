import { Head, useForm } from '@inertiajs/react';
import { fieldClass, primaryButton, WizardFrame } from '@/pages/public/reserve/frame';

type Trip = {
    location_id: number | '';
    pickup_date: string;
    pickup_time: string;
    return_date: string;
    return_time: string;
    driver_name: string;
    driver_email: string;
    driver_mobile: string;
    driver_nationality: string;
    age_band: string;
    flight_number: string;
};

type Location = { id: number; name: string; slug: string };

export default function DetailsStep({ trip, locations, vehicle, ageBands }: { trip: Trip; locations: Location[]; vehicle: string | null; ageBands: string[] }) {
    const form = useForm(trip);

    return (
        <>
            <Head title="Trip and driver" />
            <WizardFrame step={2} title="Trip and driver" lede={vehicle ? `${vehicle} is held in this browser until you confirm or pick another car.` : 'Tell us where and when, and who will drive.'}>
                <form
                    className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]"
                    onSubmit={(event) => {
                        event.preventDefault();
                        form.post('/reserve/details');
                    }}
                >
                    <div className="grid gap-4 rounded-2xl border border-[#d8d8d8] bg-white p-5 sm:grid-cols-2">
                        <label className="grid gap-1 text-xs font-medium text-[#727272] sm:col-span-2">
                            Pickup location
                            <select className={fieldClass} value={String(form.data.location_id)} onChange={(event) => form.setData('location_id', Number(event.target.value))}>
                                <option value="">Choose a location</option>
                                {locations.map((location) => (
                                    <option key={location.id} value={location.id}>
                                        {location.name}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label className="grid gap-1 text-xs font-medium text-[#727272]">
                            Pickup date
                            <input type="date" className={fieldClass} value={form.data.pickup_date} onChange={(event) => form.setData('pickup_date', event.target.value)} />
                        </label>
                        <label className="grid gap-1 text-xs font-medium text-[#727272]">
                            Pickup time
                            <input type="time" className={fieldClass} value={form.data.pickup_time} onChange={(event) => form.setData('pickup_time', event.target.value)} />
                        </label>
                        <label className="grid gap-1 text-xs font-medium text-[#727272]">
                            Return date
                            <input type="date" className={fieldClass} value={form.data.return_date} onChange={(event) => form.setData('return_date', event.target.value)} />
                        </label>
                        <label className="grid gap-1 text-xs font-medium text-[#727272]">
                            Return time
                            <input type="time" className={fieldClass} value={form.data.return_time} onChange={(event) => form.setData('return_time', event.target.value)} />
                        </label>
                        {form.errors.pickup_date && <p className="text-sm text-red-700 sm:col-span-2">{form.errors.pickup_date}</p>}
                        <label className="grid gap-1 text-xs font-medium text-[#727272]">
                            Legal name
                            <input className={fieldClass} value={form.data.driver_name} onChange={(event) => form.setData('driver_name', event.target.value)} autoComplete="name" />
                        </label>
                        <label className="grid gap-1 text-xs font-medium text-[#727272]">
                            Email
                            <input type="email" className={fieldClass} value={form.data.driver_email} onChange={(event) => form.setData('driver_email', event.target.value)} autoComplete="email" />
                        </label>
                        {form.errors.driver_email && <p className="text-sm text-red-700 sm:col-span-2">{form.errors.driver_email}</p>}
                        <label className="grid gap-1 text-xs font-medium text-[#727272]">
                            Mobile
                            <input className={fieldClass} value={form.data.driver_mobile} onChange={(event) => form.setData('driver_mobile', event.target.value)} autoComplete="tel" />
                        </label>
                        <label className="grid gap-1 text-xs font-medium text-[#727272]">
                            Nationality
                            <input className={fieldClass} value={form.data.driver_nationality} onChange={(event) => form.setData('driver_nationality', event.target.value)} />
                        </label>
                        <label className="grid gap-1 text-xs font-medium text-[#727272]">
                            Age band
                            <select className={fieldClass} value={form.data.age_band} onChange={(event) => form.setData('age_band', event.target.value)}>
                                <option value="">Choose</option>
                                {ageBands.map((band) => (
                                    <option key={band}>{band}</option>
                                ))}
                            </select>
                        </label>
                        <label className="grid gap-1 text-xs font-medium text-[#727272]">
                            Flight number
                            <input className={fieldClass} value={form.data.flight_number} onChange={(event) => form.setData('flight_number', event.target.value)} placeholder="Optional" />
                        </label>
                        <div className="sm:col-span-2">
                            <button type="submit" className={primaryButton} disabled={form.processing}>
                                Continue to extras
                            </button>
                        </div>
                    </div>
                    <p className="rounded-2xl border border-[#d8d8d8] bg-[#f8fafc] p-5 text-sm leading-6 text-[#727272]">
                        The rental is counted in calendar days in Kuwait. The pickup has to be later than now, the return later than the pickup, and the span at most 30 days. Age bands are 21–24, 25–65, and 66+. No surcharge is added.
                    </p>
                </form>
            </WizardFrame>
        </>
    );
}
