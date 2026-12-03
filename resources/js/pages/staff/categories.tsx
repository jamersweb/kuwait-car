import { Head, router, useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { control, DeskPage, primaryButton, rowLink } from '@/components/staff/desk';

type Category = { id: number; name: string; cars: number };

export default function Categories({ categories }: { categories: Category[] }) {
    const form = useForm({ name: '' });
    const errors = usePage().props.errors as { category?: string } | undefined;

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/staff/categories', { onSuccess: () => form.reset() });
    }

    return (
        <>
            <Head title="Categories" />
            <DeskPage title="Categories" note="A category in use stays until its cars move.">
                <form className="flex max-w-lg gap-2" onSubmit={submit}>
                    <input className={control} value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} placeholder="New category" />
                    <button type="submit" className={primaryButton}>Add</button>
                </form>
                {form.errors.name && <p className="mt-2 text-sm text-[#9b2c2c]">{form.errors.name}</p>}
                {errors?.category && <p className="mt-2 text-sm text-[#9b2c2c]">{errors.category}</p>}
                <div className="mt-8">
                    {categories.map((category) => (
                        <div key={category.id} className={`flex items-center justify-between gap-3 border-t border-black/8 py-4 ${rowLink}`}>
                            <div>
                                <p className="font-medium">{category.name}</p>
                                <p className="mt-1 text-sm text-[#667085]">{category.cars} {category.cars === 1 ? 'car' : 'cars'}</p>
                            </div>
                            <button
                                type="button"
                                className="inline-flex h-10 items-center rounded-full px-3 text-sm text-[#8a3a3a] transition hover:bg-[#f8ecec]"
                                onClick={() => router.delete(`/staff/categories/${category.id}`)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            </DeskPage>
        </>
    );
}
