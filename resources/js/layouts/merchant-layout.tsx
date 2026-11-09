import { Link, router, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    Boxes,
    Package,
    Store,
    ExternalLink,
    Settings,
    LogOut,
    PlusCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { User } from '@/types';

export default function MerchantLayout({
    children,
    title,
    action,
}: {
    children: React.ReactNode;
    title?: string;
    action?: React.ReactNode;
}) {
    const page = usePage();
    const user = (page.props as any).auth.user as User;
    const url = page.url;
    const shop = user.shop;

    const navItems = [
        {
            label: 'Dashboard',
            href: '/merchant/dashboard',
            icon: LayoutDashboard,
            active: url === '/merchant/dashboard',
        },
        {
            label: 'Shared Catalog',
            href: '/merchant/catalog',
            icon: Boxes,
            active: url.startsWith('/merchant/catalog'),
        },
        {
            label: 'My Shop Products',
            href: '/merchant/products',
            icon: Package,
            active: url.startsWith('/merchant/products'),
        },
        {
            label: 'Shop Settings',
            href: '/merchant/settings',
            icon: Settings,
            active: url.startsWith('/merchant/settings'),
        },
    ];

    return (
        <div className="flex min-h-screen flex-col bg-muted/20 text-foreground antialiased">
            {/* Merchant Top Bar */}
            <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        {/* Brand & Store Switcher */}
                        <div className="flex items-center gap-4">
                            <Link
                                href="/merchant/dashboard"
                                className="flex items-center gap-2.5"
                            >
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-sm font-bold tracking-widest text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900">
                                    M
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold tracking-tight">
                                        MERCHANT PORTAL
                                    </span>
                                    <span className="-mt-0.5 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                                        {shop ? shop.name : 'No Shop Bound'}
                                    </span>
                                </div>
                            </Link>

                            {shop && (
                                <a
                                    href={`/shops/${shop.slug}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hidden items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
                                >
                                    <Store className="h-3 w-3 text-emerald-500" />
                                    <span>View Customer Storefront</span>
                                    <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                                </a>
                            )}
                        </div>

                        {/* Top Nav Links */}
                        <nav className="hidden items-center gap-1 lg:flex">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                                            item.active
                                                ? 'bg-zinc-900 font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900'
                                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                        }`}
                                    >
                                        <Icon className="h-3.5 w-3.5" />
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Right Profile & Actions */}
                        <div className="flex items-center gap-2">
                            <Button
                                asChild
                                size="sm"
                                variant="outline"
                                className="hidden gap-1.5 border-dashed text-xs font-medium sm:inline-flex"
                            >
                                <Link href="/merchant/catalog/create">
                                    <PlusCircle className="h-3.5 w-3.5 text-blue-500" />
                                    <span>Contribute Product</span>
                                </Link>
                            </Button>

                            <div className="flex items-center gap-2 border-l border-border pl-2">
                                <div className="hidden flex-col text-right sm:flex">
                                    <span className="text-xs leading-none font-medium">
                                        {user.name}
                                    </span>
                                    <span className="mt-0.5 font-mono text-[10px] text-muted-foreground">
                                        Shop Owner
                                    </span>
                                </div>

                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="px-2 text-xs text-muted-foreground hover:text-destructive"
                                    onClick={() => router.post('/logout')}
                                    type="button"
                                    title="Sign Out"
                                >
                                    <LogOut className="h-3.5 w-3.5" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Navigation Row */}
                    <div className="flex scrollbar-none items-center gap-1 overflow-x-auto border-t border-border/50 py-2 lg:hidden">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                                        item.active
                                            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                            : 'text-muted-foreground hover:bg-muted'
                                    }`}
                                >
                                    <Icon className="h-3 w-3" />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </header>

            {/* Page Header (if title or action provided) */}
            {title && (
                <div className="border-b border-border/80 bg-background py-6">
                    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                        <div>
                            <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                                {title}
                            </h1>
                            {shop && (
                                <p className="mt-0.5 text-xs text-muted-foreground">
                                    Managing storefront inventory for{' '}
                                    <strong className="text-foreground">
                                        {shop.name}
                                    </strong>
                                </p>
                            )}
                        </div>
                        {action && (
                            <div className="flex items-center gap-2">
                                {action}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Page Main Content */}
            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
}
