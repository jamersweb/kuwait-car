import { Building2, CalendarDays, Car, Inbox, LayoutGrid, Mail, Newspaper, Tag } from 'lucide-react';
import type { NavItem } from '@/types';

export const staffNav: NavItem[] = [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutGrid },
    { title: 'Cars', href: '/staff/cars', icon: Car },
    { title: 'Categories', href: '/staff/categories', icon: Tag },
    { title: 'Extras', href: '/staff/extras', icon: Mail },
    { title: 'Reservations', href: '/staff/reservations', icon: CalendarDays },
    { title: 'Monthly', href: '/staff/monthly', icon: Newspaper },
    { title: 'Quotes', href: '/staff/quotes', icon: Building2 },
    { title: 'Contact', href: '/staff/contact', icon: Inbox },
    { title: 'Newsletter', href: '/staff/newsletter', icon: Mail },
];
