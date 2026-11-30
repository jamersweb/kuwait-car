import { Head } from '@inertiajs/react';

type Phone = { label: string; display: string; href: string };
type Email = { label: string; address: string };

export default function Contact({
    phones,
    emails,
}: {
    phones: Phone[];
    emails: Email[];
}) {
    return (
        <>
            <Head title="Contact" />
            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
                <h1 className="text-4xl font-semibold tracking-tight text-[#142033]">
                    Contact AI Rental Kuwait
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-[#5c6570]">
                    Questions about a car, a monthly term, or an airport
                    handover. The desk answers day and night.
                </p>
                <div className="mt-10 grid gap-10 md:grid-cols-2">
                    <div className="grid gap-6">
                        <div>
                            <h2 className="text-sm font-medium text-[#142033]">
                                Call
                            </h2>
                            <ul className="mt-2 grid gap-2">
                                {phones.map((phone) => (
                                    <li key={phone.href}>
                                        <a href={phone.href} className="text-sm">
                                            {phone.label}: {phone.display}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className="text-sm font-medium text-[#142033]">
                                Email
                            </h2>
                            <ul className="mt-2 grid gap-2">
                                {emails.map((email) => (
                                    <li key={email.address}>
                                        <a href={`mailto:${email.address}`} className="text-sm">
                                            {email.address}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className="text-sm font-medium text-[#142033]">
                                Kuwait City flagship
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-[#5c6570]">
                                Al-Shuhada Street, Sharq, Kuwait City.
                            </p>
                            <p className="mt-2 text-sm text-[#5c6570]">
                                Open 24 hours, 7 days a week.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
