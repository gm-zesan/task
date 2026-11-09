import { Link, usePage } from '@inertiajs/react';
import {
    LayoutGrid,
    Store,
    Boxes,
    Package,
    Settings,
    ShieldAlert,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { NavItem, User } from '@/types';

export function AppSidebar() {
    const page = usePage();
    const user = (page.props as any).auth?.user as User | undefined;

    let roleNavItems: NavItem[] = [
        {
            title: 'Explore Shops',
            href: '/shops',
            icon: Store,
        },
    ];

    if (user?.role === 'admin') {
        roleNavItems = [
            {
                title: 'Admin Dashboard',
                href: '/admin/dashboard',
                icon: ShieldAlert,
            },
            {
                title: 'Shops Management',
                href: '/admin/shops',
                icon: Store,
            },
            {
                title: 'Master Catalog',
                href: '/admin/products',
                icon: Boxes,
            },
            {
                title: 'Shop Owners',
                href: '/admin/owners',
                icon: Users,
            },
            {
                title: 'Public Storefronts',
                href: '/shops',
                icon: Store,
            },
        ];
    } else if (user?.role === 'shop_owner') {
        roleNavItems = [
            {
                title: 'Merchant Dashboard',
                href: '/merchant/dashboard',
                icon: LayoutGrid,
            },
            {
                title: 'Shared Catalog',
                href: '/merchant/catalog',
                icon: Boxes,
            },
            {
                title: 'My Shop Products',
                href: '/merchant/products',
                icon: Package,
            },
            {
                title: 'Shop Settings',
                href: '/merchant/settings',
                icon: Settings,
            },
            {
                title: 'View My Storefront',
                href: user.shop ? `/shops/${user.shop.slug}` : '/shops',
                icon: Store,
            },
        ];
    }

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={roleNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
