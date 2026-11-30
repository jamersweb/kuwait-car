import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

export default function StaffLayout({
    breadcrumbs = [],
    children,
}: {
    breadcrumbs?: BreadcrumbItem[];
    children: React.ReactNode;
}) {
    return <AppLayout breadcrumbs={breadcrumbs}>{children}</AppLayout>;
}
