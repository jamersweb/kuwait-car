import { Head, Link } from '@inertiajs/react';
import type { VehicleCardData } from '@/components/vehicle-card';

const features = [
    { icon: '/images/figma/icon-car.svg', title: 'Wide Range of Vehicles', text: 'Economy to ultra-luxury SUVs', width: 30, height: 32 },
    { icon: '/images/figma/icon-building.svg', title: 'Corporate & Project Solutions', text: 'Tailored fleet rental for businesses', width: 30, height: 30 },
    { icon: '/images/figma/icon-plane.svg', title: 'Airport Delivery', text: 'Kuwait International Airport VIP handover', width: 32, height: 32 },
    { icon: '/images/figma/icon-time.svg', title: '24/7 Support', text: 'Always available roadside & concierge', width: 32, height: 32 },
];

const fleet = [
    { photo: '/images/figma/car-lexus.png', spec: 'Lexus · 3.5L Twin-Turbo V6 · 2025', name: 'Lexus LX600 F-Sport' },
    { photo: '/images/figma/car-sports.png', spec: 'Toyota · 3.5L Twin-Turbo V6 · 2025', name: 'Toyota Land Cruiser 300 VXR' },
    { photo: '/images/figma/car-tucson.png', spec: 'Lexus · 3.5L Twin-Turbo V6 · 2025', name: 'Nissan Patrol V8 Platinum' },
    { photo: '/images/figma/car-audi.png', spec: 'Lexus · 3.5L Twin-Turbo V6 · 2025', name: 'Lexus LX600 F-Sport' },
];

const serviceCards = [
    { icon: '/images/figma/icon-service-car.svg', title: 'Luxurious Car Rentals', text: 'Choose from a premium fleet of luxury cars, SUVs, and sedans, offering exceptional comfort, style, and performance for every journey.', width: 38, height: 40 },
    { icon: '/images/figma/icon-calendar.svg', title: 'Easy Booking Process', text: 'Book your preferred vehicle in just a few clicks with our fast, simple, and hassle-free reservation system.', width: 36, height: 36 },
    { icon: '/images/figma/icon-dollar.svg', title: 'Flexible Pricing Plans', text: 'Enjoy affordable daily, weekly, and monthly rental options with transparent pricing and no hidden charges.', width: 40, height: 40 },
    { icon: '/images/figma/icon-tools.svg', title: 'Well-Maintained Fleet', text: 'Every vehicle is regularly serviced, professionally cleaned, and inspected to ensure a safe, reliable, and comfortable drive.', width: 34, height: 34 },
];

function IconBox({ src, width, height }: { src: string; width: number; height: number }) {
    return (
        <span className="grid size-12 shrink-0 place-items-center rounded-[8px] border-[0.75px] border-[#22448a] bg-[#eff6ff]">
            <img src={src} alt="" width={width} height={height} />
        </span>
    );
}

function FleetCard({ photo, spec, name }: { photo: string; spec: string; name: string }) {
    return (
        <article className="overflow-hidden rounded-[20px] border border-[#d8d8d8] bg-white shadow-[0_0_60px_rgba(0,0,0,0.05)]">
            <img src={photo} alt="" className="h-[203px] w-full object-cover" />
            <div className="px-5 pt-2 pb-4">
                <p className="text-[12px] leading-[30px] font-medium text-[#171717]">{spec}</p>
                <h3 className="text-[18px] leading-[30px] text-[#1f2021] [font-family:'Clash_Display',sans-serif]">{name}</h3>
                <div className="my-1 h-px bg-[#e6e6e6]" />
                <ul className="flex items-center gap-3 py-1 text-[10px] text-[#1f2021] capitalize">
                    <li className="inline-flex items-center gap-1">
                        <img src="/images/figma/icon-users.svg" alt="" width={18} height={18} />
                        05 Seats
                    </li>
                    <li className="inline-flex items-center gap-1">
                        <img src="/images/figma/icon-clock.svg" alt="" width={18} height={18} />
                        Automatic
                    </li>
                    <li className="inline-flex items-center gap-1">
                        <img src="/images/figma/icon-fuel.svg" alt="" width={16} height={18} />
                        Petrol
                    </li>
                </ul>
                <div className="my-1 h-px bg-[#e6e6e6]" />
                <div className="mt-1 flex items-end justify-between">
                    <p>
                        <span className="block text-[16px] leading-[30px] text-[#727272]">Starting at</span>
                        <span className="text-[18px] leading-[30px] text-[#1f2021] [font-family:'Clash_Display',sans-serif]">
                            KD 65<span className="text-[12px]">/day</span>
                        </span>
                    </p>
                    <Link href="/reserve" className="inline-flex h-8 w-[108px] items-center justify-center rounded-[4px] bg-[#22448a] text-[16px] text-white capitalize">
                        Rent Now
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default function Home({ vehicles: _vehicles }: { vehicles: VehicleCardData[] }) {
    void _vehicles;

    return (
        <>
            <Head title="Home" />
            <section className="relative h-[600px] overflow-hidden bg-[#0f131a]">
                <img src="/images/figma/hero.png" alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35" />
                <div className="relative mx-auto flex h-full max-w-[720px] flex-col items-center px-4 pt-[116px] text-center text-white">
                    <h1 className="text-[48px] leading-[55px] font-medium [font-family:'Clash_Display',sans-serif] lg:text-[52px]">
                        Drive Your Dream Car
                        <span className="block">Across Kuwait</span>
                    </h1>
                    <p className="mt-4 w-full max-w-[560px] text-[16px] leading-[26px]">
                        Premium vehicles for daily, monthly, corporate and airport rentals across Kuwait. Experience instant booking, pristine luxury, and 24/7 dedicated concierge.
                    </p>
                    <div className="mt-6 flex gap-3.5">
                        <Link href="/reserve" className="inline-flex h-10 w-[146px] items-center justify-center rounded-[4px] bg-[#22448a] text-[16px] capitalize">
                            Book A CAR
                        </Link>
                        <Link href="/cars" className="inline-flex h-10 w-[146px] items-center justify-center rounded-[4px] border border-[#1f2021] bg-[#121315] text-[16px] capitalize">
                            Explore Fleet
                        </Link>
                    </div>
                </div>
            </section>

            <div className="relative z-10 mx-auto -mt-[120px] max-w-[1059px] px-4">
                <div className="rounded-[8px] bg-white px-4 py-3 shadow-[0_18px_50px_rgba(15,23,42,0.12)]">
                    <div className="flex flex-wrap gap-1">
                        <span className="inline-flex h-10 items-center gap-2 rounded-[4px] bg-[#22448a] px-3 text-[14px] text-white">
                            <img src="/images/figma/icon-car.svg" alt="" width={15} height={16} />
                            Pickup & Return
                        </span>
                        <Link href="/monthly-rental" className="inline-flex h-10 items-center gap-2 rounded-[4px] px-3 text-[14px] text-[#393b3a]">
                            <img src="/images/figma/icon-calendar.svg" alt="" width={16} height={16} />
                            Monthly Rental
                        </Link>
                        <Link href="/corporate" className="inline-flex h-10 items-center gap-2 rounded-[4px] px-3 text-[14px] text-[#393b3a]">
                            <img src="/images/figma/icon-building.svg" alt="" width={16} height={16} />
                            Corporate & Fleet
                        </Link>
                        <Link href="/airport-pickup" className="inline-flex h-10 items-center gap-2 rounded-[4px] px-3 text-[14px] text-[#393b3a]">
                            <img src="/images/figma/icon-plane.svg" alt="" width={16} height={16} />
                            Airport Pickup
                        </Link>
                    </div>
                    <form action="/cars" className="mt-2 grid items-end gap-3 lg:grid-cols-[198px_198px_210px_210px_146px]">
                        <label className="grid gap-1 text-[12px] text-[#727272]">
                            Pickup Location
                            <span className="flex h-9 items-center rounded-[4px] border border-[#e1e8ef] px-3 text-[12px] text-[#1f2021]">
                                Kuwait City Flagship
                            </span>
                        </label>
                        <label className="grid gap-1 text-[12px] text-[#727272]">
                            Return Location
                            <span className="flex h-9 items-center rounded-[4px] border border-[#e1e8ef] px-3 text-[12px] text-[#1f2021]">
                                Same as Pickup Location
                            </span>
                        </label>
                        <div className="grid gap-1 text-[12px] text-[#727272]">
                            Pickup Date & Time
                            <span className="grid grid-cols-[126px_76px] gap-2">
                                <span className="flex h-9 items-center rounded-[4px] border border-[#e1e8ef] px-3 text-[#1f2021]">10/07/2026</span>
                                <span className="flex h-9 items-center rounded-[4px] border border-[#e1e8ef] px-3 text-[#1f2021]">10:10</span>
                            </span>
                        </div>
                        <div className="grid gap-1 text-[12px] text-[#727272]">
                            Return Date & Time
                            <span className="grid grid-cols-[126px_76px] gap-2">
                                <span className="flex h-9 items-center rounded-[4px] border border-[#e1e8ef] px-3 text-[#1f2021]">10/07/2026</span>
                                <span className="flex h-9 items-center rounded-[4px] border border-[#e1e8ef] px-3 text-[#1f2021]">10:10</span>
                            </span>
                        </div>
                        <button className="inline-flex h-9 items-center justify-center rounded-[4px] bg-[#22448a] text-[14px] text-white">
                            Search Cars
                        </button>
                    </form>
                </div>
            </div>

            <section className="bg-[#f8fafc]">
                <div className="mx-auto grid max-w-[1440px] gap-4 px-6 py-10 sm:grid-cols-2 xl:grid-cols-4 xl:px-[69px]">
                    {features.map((feature) => (
                        <article key={feature.title} className="flex h-[124px] items-center gap-[19px] rounded-[4px] border-2 border-[#e1e8ef] bg-white px-4">
                            <IconBox src={feature.icon} width={feature.width} height={feature.height} />
                            <div>
                                <h2 className="text-[14px] text-[#22448a]">{feature.title}</h2>
                                <p className="text-[14px] text-[#1f2021]">{feature.text}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-20">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 className="text-[36px] leading-[55px] font-medium text-[#1f2021] [font-family:'Clash_Display',sans-serif]">Popular Rental Cars</h2>
                        <p className="text-[14px] text-[#727272]">Exceptional Vehicles, Tailored for Kuwait</p>
                    </div>
                    <Link href="/cars" className="inline-flex h-[60px] items-center gap-3 rounded-[4px] border border-[#e1e8ef] px-6 text-[16px]">
                        View All Cars
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>
                <div className="mt-8 grid gap-1.5 sm:grid-cols-2 xl:grid-cols-4">
                    {[...fleet, ...fleet].map((car, index) => (
                        <FleetCard key={`${car.name}-${index}`} {...car} />
                    ))}
                </div>
            </section>

            <section
                className="bg-[#070b14] bg-cover bg-center text-white"
                style={{ backgroundImage: 'url(/images/figma/service-bg.svg)' }}
            >
                <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-20 lg:grid-cols-[420px_1fr] lg:px-20">
                    <div>
                        <p className="text-[14px]">The AI Rental Distinction</p>
                        <h2 className="mt-3 max-w-[443px] text-[36px] leading-[38px] font-medium [font-family:'Clash_Display',sans-serif]">
                            Exceptional Service in Every Mile, Every Time
                        </h2>
                        <p className="mt-4 max-w-[401px] text-[14px] leading-normal text-[#b9b9b9]">
                            Why leading Kuwait families, corporations, and international visitors trust AI Rental.
                        </p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        {serviceCards.map((card) => (
                            <article key={card.title} className="rounded-[8px] border border-[#1f2021] bg-[#0f131a] p-6">
                                <span className="grid size-[60px] place-items-center rounded-[8px] border-[0.75px] border-[#22448a] bg-[#22448a]/18">
                                    <img src={card.icon} alt="" width={card.width} height={card.height} />
                                </span>
                                <h3 className="mt-4 text-[18px] capitalize [font-family:'Clash_Display',sans-serif]">{card.title}</h3>
                                <p className="mt-2 text-[12px] leading-normal text-[#f5f5f5] capitalize">{card.text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-20 lg:grid-cols-[600px_1fr] lg:px-[75px]">
                <div className="relative h-[520px]">
                    <img src="/images/figma/collage-jeep.png" alt="" className="absolute top-0 left-4 h-[300px] w-[250px] rounded-[12px] object-cover" />
                    <img src="/images/figma/collage-amg.png" alt="" className="absolute top-8 right-0 h-[180px] w-[230px] rounded-[12px] object-cover" />
                    <div className="absolute bottom-10 left-8 z-10 grid h-[174px] w-[174px] place-items-center rounded-[8px] bg-[#22448a] text-center text-white">
                        <p>
                            <span className="block text-[42px] leading-none font-medium [font-family:'Clash_Display',sans-serif]">2023</span>
                            <span className="mt-2 block text-[16px] leading-tight">years of experiences</span>
                        </p>
                    </div>
                    <img src="/images/figma/collage-sedan.png" alt="" className="absolute right-4 bottom-0 h-[220px] w-[250px] rounded-[12px] object-cover" />
                </div>
                <div>
                    <p className="text-[14px] text-[#22448a]">Business & Contracting Fleet</p>
                    <h2 className="mt-2 max-w-[443px] text-[36px] leading-[38px] font-medium text-[#1f2021] [font-family:'Clash_Display',sans-serif]">
                        Fleet Solutions for Your Business
                    </h2>
                    <p className="mt-4 max-w-[401px] text-[14px] text-[#393b3a]">
                        Flexible vehicle solutions for companies, oil & gas contractors, and governmental entities across Kuwait.
                    </p>
                    <ul className="mt-6 grid gap-2.5 text-[16px] leading-[30px]">
                        {[
                            'Large & Diverse Fleet (Sedans, 4x4 Pickups, Luxury SUVs)',
                            'Flexible Monthly & Multi-Year Contracting Terms',
                            'Dedicated Corporate Account Manager & Priority Dispatch',
                            'Doorstep Preventive Maintenance & Free Replacement Cars',
                        ].map((item) => (
                            <li key={item} className="flex gap-4">
                                <span className="text-[#22448a]">✓</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <div className="mt-6 flex gap-3">
                        <Link href="/contact" className="inline-flex h-10 w-[160px] items-center justify-center rounded-[4px] bg-[#22448a] text-[16px] text-white capitalize">
                            Request a Quote
                        </Link>
                        <Link href="/corporate" className="inline-flex h-10 w-[146px] items-center justify-center rounded-[4px] border border-[#1f2021] bg-[#121315] text-[16px] text-white capitalize">
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>

            <section className="mx-auto grid max-w-[1440px] gap-6 px-6 pb-16 lg:grid-cols-2 lg:px-20">
                <article className="rounded-[8px] border border-[#1f2021] bg-[#0f131a] p-8 text-white">
                    <p className="text-[14px]">Long-Term Value</p>
                    <h2 className="mt-2 text-[36px] leading-[38px] font-medium [font-family:'Clash_Display',sans-serif]">Flexible Monthly Car Rental</h2>
                    <p className="mt-3 max-w-[442px] text-[14px]">Drive brand-new vehicles without long-term bank commitments or depreciation worries.</p>
                    <ul className="mt-5 grid gap-2.5 text-[16px] leading-[30px]">
                        {[
                            'Competitive Monthly Rates with significant long-term savings',
                            'Doorstep routine maintenance & oil service included',
                            'Immediate replacement vehicle in case of servicing',
                        ].map((item) => (
                            <li key={item} className="flex gap-4"><span className="text-[#22448a]">✓</span>{item}</li>
                        ))}
                    </ul>
                    <Link href="/monthly-rental" className="mt-6 flex h-10 w-full items-center justify-center gap-2 rounded-[4px] bg-[#22448a] text-[14px] font-semibold">
                        Explore Monthly Rentals <span aria-hidden="true">→</span>
                    </Link>
                </article>
                <article className="rounded-[8px] border border-[#1f2021] bg-[#0f131a] p-8 text-white">
                    <p className="text-[14px]">Kuwait International Airport (KWI)</p>
                    <h2 className="mt-2 text-[36px] leading-[38px] font-medium [font-family:'Clash_Display',sans-serif]">Your Car Ready When You Land</h2>
                    <p className="mt-3 max-w-[442px] text-[14px]">Direct VIP curbside delivery at Kuwait International Airport (T1, T4 & T5) 24 hours a day.</p>
                    <ul className="mt-5 grid gap-2.5 text-[16px] leading-[30px]">
                        {[
                            'Arrivals curbside handover at Terminal 1, 4 (Kuwait Airways) & 5',
                            'Live flight monitoring so your car is ready regardless of flight delays',
                            'Fast 3-minute key handover with zero queueing at airport counters',
                        ].map((item) => (
                            <li key={item} className="flex gap-4"><span className="text-[#22448a]">✓</span>{item}</li>
                        ))}
                    </ul>
                    <Link href="/airport-pickup" className="mt-6 flex h-10 w-full items-center justify-center gap-2 rounded-[4px] bg-[#1f2021] text-[14px] font-semibold">
                        Book Airport Rental <span aria-hidden="true">→</span>
                    </Link>
                </article>
            </section>

            <section className="bg-[#e5e5e5] px-4 py-24 text-center">
                <p className="text-[14px] text-[#1f2021]">Instant Kuwait Car Rental</p>
                <h2 className="mt-2 text-[36px] leading-[38px] font-medium text-[#1f2021] [font-family:'Clash_Display',sans-serif]">Ready to Drive Across Kuwait?</h2>
                <p className="mx-auto mt-3 max-w-[401px] text-[14px] leading-normal text-[#1f2021]">
                    Book online now or speak directly with our VIP car rental specialists. Instant confirmation available 24/7.
                </p>
                <div className="mt-6 flex justify-center gap-3">
                    <Link href="/reserve" className="inline-flex h-10 w-[160px] items-center justify-center rounded-[4px] bg-[#22448a] text-[16px] text-white capitalize">
                        Book Your Car
                    </Link>
                    <Link href="/contact" className="inline-flex h-10 w-[146px] items-center justify-center rounded-[4px] border border-[#1f2021] bg-[#121315] text-[16px] text-white capitalize">
                        Contact us
                    </Link>
                </div>
            </section>
        </>
    );
}
