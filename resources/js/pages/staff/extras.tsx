import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { control, DeskPage, primaryButton, quietButton, rowLink } from '@/components/staff/desk';

type Extra = { id: number; name: string; code: string; daily_price: string; requires_airport: boolean };

export default function Extras({ extras }: { extras: Extra[] }) {
    const [editing, setEditing] = useState<number | null>(null);
    const form = useForm({ name: '', daily_price: '' });

    return (
        <>
            <Head title="Extras" />
            <DeskPage title="Extras" note="Daily prices. The code stays fixed.">
                <div>
                    {extras.map((extra) => (
                        <div key={extra.id} className={`border-t border-black/8 py-4 ${rowLink}`}>
                            {editing === extra.id ? (
                                <form
                                    className="flex flex-wrap items-center gap-2"
                                    onSubmit={(event) => {
                                        event.preventDefault();
                                        form.put(`/staff/extras/${extra.id}`, { onSuccess: () => setEditing(null) });
                                    }}
                                >
                                    <input className={`${control} max-w-sm`} value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} />
                                    <input className={`${control} w-32`} value={form.data.daily_price} onChange={(event) => form.setData('daily_price', event.target.value)} />
                                    <button type="submit" className={primaryButton}>Save</button>
                                </form>
                            ) : (
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <p className="font-medium">{extra.name}</p>
                                        <p className="mt-1 text-sm text-[#667085]">
                                            KD {extra.daily_price} a day{extra.requires_airport ? ' · airport pickup only' : ''}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        className={quietButton}
                                        onClick={() => {
                                            form.setData({ name: extra.name, daily_price: extra.daily_price });
                                            setEditing(extra.id);
                                        }}
                                    >
                                        Edit
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </DeskPage>
        </>
    );
}
