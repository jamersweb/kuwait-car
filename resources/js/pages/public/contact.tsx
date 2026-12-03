import { Head, useForm } from '@inertiajs/react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import type { FormEvent } from 'react';
import { useAcknowledgement } from '@/hooks/use-acknowledgement';

type PhoneItem = { label: string; display: string; href: string };
type Email = { label: string; address: string };

export default function Contact({
    phones,
    emails,
}: {
    phones: PhoneItem[];
    emails: Email[];
}) {
    const form = useForm({ name: '', email: '', mobile: '', subject: '', message: '' });
    const note = useAcknowledgement('contact');

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/contact');
    }

    return (
        <>
            <Head title="Contact" />
            <section className="relative flex min-h-[360px] items-center justify-center bg-[#0e141b]">
                <img src="/images/brand/hero-about.jpg" alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-[#0e141b]/60" />
                <div className="relative max-w-3xl px-4 text-center text-white">
                    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Contact AI Rental Kuwait</h1>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/85">
                        Have questions regarding car availability, monthly contracts, or Kuwait Airport delivery? The desk is available 24 hours a day, 365 days a year.
                    </p>
                </div>
            </section>
            <section className="bg-[#f4f6f8]">
                <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 lg:grid-cols-2">
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-semibold">Direct Communication</h2>
                        <ul className="mt-6 grid gap-6">
                            <li className="flex gap-3">
                                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#eef3fb] text-[#204395]">
                                    <Phone className="size-4" />
                                </span>
                                <div>
                                    <p className="text-sm font-medium">Call On WhatsApp 24/7</p>
                                    {phones.map((phone) => (
                                        <a key={phone.href} href={phone.href} className="block text-sm text-slate-600">
                                            {phone.display}
                                        </a>
                                    ))}
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#eef3fb] text-[#204395]">
                                    <Mail className="size-4" />
                                </span>
                                <div>
                                    <p className="text-sm font-medium">Email inquiries</p>
                                    {emails.map((email) => (
                                        <a key={email.address} href={`mailto:${email.address}`} className="block text-sm text-slate-600">
                                            {email.address}
                                        </a>
                                    ))}
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#eef3fb] text-[#204395]">
                                    <MapPin className="size-4" />
                                </span>
                                <div>
                                    <p className="text-sm font-medium">Flagship headquarters</p>
                                    <p className="text-sm text-slate-600">Al-Shuhada Street, Sharq, Kuwait City.</p>
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#eef3fb] text-[#204395]">
                                    <Clock className="size-4" />
                                </span>
                                <div>
                                    <p className="text-sm font-medium">Working hours</p>
                                    <p className="text-sm text-slate-600">Open 24 hours, 7 days a week.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    {note ? (
                        <p className="rounded-2xl bg-white p-6 text-sm shadow-sm">{note}</p>
                    ) : (
                    <form className="rounded-2xl bg-white p-6 shadow-sm" onSubmit={submit}>
                        <h2 className="text-lg font-semibold">Send Us a Message</h2>
                        <p className="mt-1 text-sm text-slate-500">The desk stores this message. Nothing is emailed from the site.</p>
                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                            <label className="grid gap-1 text-[11px] tracking-wide text-slate-500 uppercase">
                                Full name *
                                <input className="h-11 rounded-md border border-slate-200 px-3 text-sm normal-case" value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} />
                                {form.errors.name && <span className="text-red-600 normal-case">{form.errors.name}</span>}
                            </label>
                            <label className="grid gap-1 text-[11px] tracking-wide text-slate-500 uppercase">
                                Email address *
                                <input className="h-11 rounded-md border border-slate-200 px-3 text-sm normal-case" type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} />
                            </label>
                            <label className="grid gap-1 text-[11px] tracking-wide text-slate-500 uppercase">
                                Mobile *
                                <input className="h-11 rounded-md border border-slate-200 px-3 text-sm normal-case" value={form.data.mobile} onChange={(event) => form.setData('mobile', event.target.value)} />
                                {form.errors.mobile && <span className="text-red-600 normal-case">{form.errors.mobile}</span>}
                            </label>
                            <label className="grid gap-1 text-[11px] tracking-wide text-slate-500 uppercase">
                                Subject *
                                <input className="h-11 rounded-md border border-slate-200 px-3 text-sm normal-case" value={form.data.subject} onChange={(event) => form.setData('subject', event.target.value)} />
                            </label>
                            <label className="grid gap-1 text-[11px] tracking-wide text-slate-500 uppercase sm:col-span-2">
                                Message *
                                <textarea className="min-h-32 rounded-md border border-slate-200 px-3 py-2 text-sm normal-case" value={form.data.message} onChange={(event) => form.setData('message', event.target.value)} />
                                {form.errors.message && <span className="text-red-600 normal-case">{form.errors.message}</span>}
                            </label>
                        </div>
                        <button type="submit" disabled={form.processing} className="mt-4 h-11 w-full rounded-md bg-[#204395] text-sm font-medium text-white">
                            Send Message
                        </button>
                    </form>
                    )}
                </div>
            </section>
        </>
    );
}
