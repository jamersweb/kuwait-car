import { Head, Link } from '@inertiajs/react';
import { DeskPage, rowLink, Status } from '@/components/staff/desk';

type Count = { label: string; count: number; href: string };
type Recent = { id: number; reference: string | null; vehicle: string | null; status: string; total: string };

export default function Dashboard({ counts, reservations }: { counts: Count[]; reservations: Recent[] }) {
    return (
        <>
            <Head title="Staff" />
            <DeskPage title="Desk" note="Fleet, reservations, and stored forms.">
                <div className="flex flex-wrap border-y border-black/8">
                    {counts.map((item, index) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`min-w-36 flex-1 px-4 py-4 transition-colors duration-200 hover:bg-[#f4f7fc] ${index > 0 ? 'border-l border-black/8' : ''}`}
                        >
                            <p className="text-[28px] leading-none font-semibold tracking-tight tabular-nums">{item.count}</p>
                            <p className="mt-2 text-sm text-[#667085]">{item.label}</p>
                        </Link>
                    ))}
                </div>

                <h2 className="mt-10 text-sm font-medium text-[#12141a]">Newest reservations</h2>
                <div className="mt-3 overflow-hidden">
                    {reservations.length === 0 && <p className="py-6 text-sm text-[#667085]">No reservations yet.</p>}
                    {reservations.map((reservation) => (
                        <Link
                            key={reservation.id}
                            href={`/staff/reservations/${reservation.id}`}
                            className={`grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto_auto] items-center gap-4 border-t border-black/8 py-4 text-sm ${rowLink}`}
                        >
                            <span className="font-medium">{reservation.reference ?? 'No reference'}</span>
                            <span className="text-[#667085]">{reservation.vehicle}</span>
                            <Status value={reservation.status} />
                            <span className="tabular-nums">KD {reservation.total}</span>
                        </Link>
                    ))}
                </div>
            </DeskPage>
        </>
    );
}
