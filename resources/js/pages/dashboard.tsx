import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';

export default function Dashboard() {
    return (
        <>
            <Head title="Staff" />
            <div className="px-4 py-8">
                <h1 className="text-2xl font-semibold tracking-tight">
                    Staff desk
                </h1>
                <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
                    The fleet, reservations, and messages land here.
                </p>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Staff desk',
            href: dashboard(),
        },
    ],
};
