import { usePage } from '@inertiajs/react';

export function useAcknowledgement(form: string): string | null {
    const stored = usePage().props.acknowledgement as { form?: string; message?: string } | null;

    return stored?.form === form && typeof stored.message === 'string' ? stored.message : null;
}
