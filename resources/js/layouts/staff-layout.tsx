import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

const deskTheme = {
    '--background': '#f6f7f9',
    '--foreground': '#12141a',
    '--card': '#ffffff',
    '--card-foreground': '#12141a',
    '--popover': '#ffffff',
    '--popover-foreground': '#12141a',
    '--muted': '#f1f2f4',
    '--muted-foreground': '#667085',
    '--border': 'rgba(16, 20, 28, 0.08)',
    '--input': 'rgba(16, 20, 28, 0.12)',
    '--sidebar': '#0f141c',
    '--sidebar-foreground': '#e7edf5',
    '--sidebar-primary': '#22448a',
    '--sidebar-primary-foreground': '#ffffff',
    '--sidebar-accent': '#1b2740',
    '--sidebar-accent-foreground': '#ffffff',
    '--sidebar-border': 'rgba(255,255,255,0.08)',
    '--sidebar-ring': '#22448a',
} as React.CSSProperties;

export default function StaffLayout({
    breadcrumbs = [],
    children,
}: {
    breadcrumbs?: BreadcrumbItem[];
    children: React.ReactNode;
}) {
    return (
        <div className="staff-desk contents" style={deskTheme}>
            <AppLayout breadcrumbs={breadcrumbs}>{children}</AppLayout>
        </div>
    );
}
