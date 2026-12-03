import { Head } from '@inertiajs/react';
import { DeskPage, rowLink } from '@/components/staff/desk';

type Row = { id: number; heading: string; detail: string; body: string | null };

export default function Submissions({ title, rows }: { title: string; rows: Row[] }) {
    return (
        <>
            <Head title={title} />
            <DeskPage title={title} note="Newest first. The desk does not reply from this page.">
                {rows.length === 0 && <p className="text-sm text-[#667085]">Nothing stored yet.</p>}
                <div>
                    {rows.map((row) => (
                        <article key={row.id} className={`border-t border-black/8 py-4 ${rowLink}`}>
                            <p className="font-medium">{row.heading}</p>
                            <p className="mt-1 text-sm text-[#667085]">{row.detail}</p>
                            {row.body && <p className="mt-3 max-w-2xl text-sm leading-6">{row.body}</p>}
                        </article>
                    ))}
                </div>
            </DeskPage>
        </>
    );
}
