import { Link, router, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import {
    Store,
    ShieldCheck,
    ArrowRight,
    UserCircle,
    LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { User } from '@/types';

export default function StorefrontLayout({
    children,
    currentShopName,
    currentShopSlug,
    transparentHeader = false,
}: {
    children: React.ReactNode;
    currentShopName?: string;
    currentShopSlug?: string;
    transparentHeader?: boolean;
}) {
    const { auth } = usePage<{ auth: { user: User | null } }>().props;
    const user = auth?.user;
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isTransparent = transparentHeader && !isScrolled;

    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground antialiased selection:bg-zinc-900 selection:text-white dark:selection:bg-white dark:selection:text-zinc-900">
            {/* Main Navigation - Fixed with Dynamic Scroll Transition */}
            <header
                className={`${
                    transparentHeader
                        ? 'fixed top-0 right-0 left-0 z-50'
                        : 'sticky top-0 z-40'
                } w-full transition-all duration-300 ${
                    isTransparent
                        ? 'border-b border-white/10 bg-transparent'
                        : 'border-b border-border bg-background/90 shadow-xs backdrop-blur-md'
                }`}
            >
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    {/* Brand */}
                    <div className="flex items-center gap-6">
                        <Link
                            href="/shops"
                            className="group flex items-center gap-2"
                        >
                            <div
                                className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold tracking-widest transition-transform group-hover:scale-105 ${
                                    isTransparent
                                        ? 'bg-white text-zinc-950 shadow-md'
                                        : 'bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900'
                                }`}
                            >
                                K
                            </div>
                            <div className="flex flex-col">
                                <span
                                    className={`text-sm font-semibold tracking-tight transition-colors ${
                                        isTransparent
                                            ? 'text-white'
                                            : 'text-foreground'
                                    }`}
                                >
                                    KURA STORE
                                </span>
                                <span
                                    className={`-mt-0.5 font-mono text-[10px] tracking-wider uppercase transition-colors ${
                                        isTransparent
                                            ? 'text-zinc-300'
                                            : 'text-muted-foreground'
                                    }`}
                                >
                                    Shared Catalog Hub
                                </span>
                            </div>
                        </Link>

                        {/* Breadcrumb Context if inside a specific shop */}
                        {currentShopName && (
                            <div
                                className={`hidden items-center gap-2 border-l pl-4 text-xs transition-colors md:flex ${
                                    isTransparent
                                        ? 'border-white/20 text-zinc-300'
                                        : 'border-border text-muted-foreground'
                                }`}
                            >
                                <span>Browsing</span>
                                <ArrowRight className="h-3 w-3 opacity-60" />
                                <Link
                                    href={`/shops/${currentShopSlug}`}
                                    className={`font-medium hover:underline ${
                                        isTransparent
                                            ? 'text-white'
                                            : 'text-foreground'
                                    }`}
                                >
                                    {currentShopName}
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Nav Actions */}
                    <div className="flex items-center gap-3">
                        <Button
                            asChild
                            variant="ghost"
                            size="sm"
                            className={`gap-1.5 text-xs font-medium transition-colors ${
                                isTransparent
                                    ? 'text-zinc-200 hover:bg-white/10 hover:text-white'
                                    : 'text-foreground hover:bg-muted'
                            }`}
                        >
                            <Link href="/shops">
                                <Store className="h-3.5 w-3.5" />
                                <span>Explore Shops</span>
                            </Link>
                        </Button>

                        {user ? (
                            <div
                                className={`flex items-center gap-2 border-l pl-2 ${
                                    isTransparent
                                        ? 'border-white/20'
                                        : 'border-border'
                                }`}
                            >
                                {user.role === 'admin' && (
                                    <Button
                                        asChild
                                        size="sm"
                                        variant="outline"
                                        className={`gap-1.5 text-xs transition-colors ${
                                            isTransparent
                                                ? 'border-white/25 bg-white/15 text-white hover:bg-white/25'
                                                : 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900'
                                        }`}
                                    >
                                        <Link href="/admin/dashboard">
                                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                                            <span>Admin Panel</span>
                                        </Link>
                                    </Button>
                                )}

                                {user.role === 'shop_owner' && (
                                    <Button
                                        asChild
                                        size="sm"
                                        variant="outline"
                                        className={`gap-1.5 text-xs transition-colors ${
                                            isTransparent
                                                ? 'border-white/25 bg-white/15 text-white hover:bg-white/25'
                                                : 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900'
                                        }`}
                                    >
                                        <Link href="/merchant/dashboard">
                                            <Store className="h-3.5 w-3.5 text-blue-400" />
                                            <span>Merchant Portal</span>
                                        </Link>
                                    </Button>
                                )}

                                <div
                                    className={`hidden items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium sm:flex ${
                                        isTransparent
                                            ? 'border border-white/15 bg-white/10 text-zinc-200'
                                            : 'border border-border bg-muted/50 text-muted-foreground'
                                    }`}
                                >
                                    <UserCircle className="h-3.5 w-3.5" />
                                    <span>
                                        {user.name
                                            ? user.name.split(' ')[0]
                                            : 'User'}
                                    </span>
                                    <span
                                        className={`rounded border px-1 font-mono text-[10px] uppercase ${
                                            isTransparent
                                                ? 'border-white/30 bg-white/20 text-white'
                                                : 'border-border bg-background'
                                        }`}
                                    >
                                        {user.role}
                                    </span>
                                </div>

                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className={`px-2 text-xs transition-colors ${
                                        isTransparent
                                            ? 'text-zinc-300 hover:bg-white/10 hover:text-red-400'
                                            : 'text-muted-foreground hover:text-destructive'
                                    }`}
                                    onClick={() => router.post('/logout')}
                                    type="button"
                                    title="Sign Out"
                                >
                                    <LogOut className="h-3.5 w-3.5" />
                                </Button>
                            </div>
                        ) : (
                            <div
                                className={`flex items-center gap-2 border-l pl-2 ${
                                    isTransparent
                                        ? 'border-white/20'
                                        : 'border-border'
                                }`}
                            >
                                <Button
                                    asChild
                                    variant="ghost"
                                    size="sm"
                                    className={`text-xs font-medium transition-colors ${
                                        isTransparent
                                            ? 'text-zinc-200 hover:bg-white/10 hover:text-white'
                                            : 'text-foreground hover:bg-muted'
                                    }`}
                                >
                                    <Link href="/login">Sign In</Link>
                                </Button>
                                <Button
                                    asChild
                                    size="sm"
                                    className={`gap-1 text-xs font-medium shadow-md transition-all ${
                                        isTransparent
                                            ? 'bg-white text-zinc-950 hover:bg-zinc-100'
                                            : 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900'
                                    }`}
                                >
                                    <Link href="/login">
                                        <span>Merchant Access</span>
                                        <ArrowRight className="ml-1 h-3 w-3" />
                                    </Link>
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Page Content */}
            <main className="w-full flex-1">{children}</main>

            {/* Premium Editorial Footer */}
            <footer className="mt-24 border-t border-border bg-background">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                        <div className="space-y-3 md:col-span-2">
                            <div className="flex items-center gap-2">
                                <div className="flex h-6 w-6 items-center justify-center rounded bg-zinc-900 text-xs font-bold text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900">
                                    K
                                </div>
                                <span className="text-sm font-semibold tracking-tight">
                                    KURA COMMERCE PLATFORM
                                </span>
                            </div>
                            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
                                A curated multi-vendor architecture engineered
                                with a crowdsourced Shared Product Catalog,
                                shop-level price and thumbnail customization,
                                and strict customer isolation.
                            </p>
                        </div>

                        <div>
                            <h4 className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                Architecture
                            </h4>
                            <ul className="space-y-2 text-xs">
                                <li>
                                    <span className="text-muted-foreground">
                                        Backend:
                                    </span>{' '}
                                    Laravel 11/12 (PHP 8.3+)
                                </li>
                                <li>
                                    <span className="text-muted-foreground">
                                        Frontend:
                                    </span>{' '}
                                    React 19 + Inertia.js 3
                                </li>
                                <li>
                                    <span className="text-muted-foreground">
                                        Styling:
                                    </span>{' '}
                                    Tailwind CSS v4
                                </li>
                                <li>
                                    <span className="text-muted-foreground">
                                        Database:
                                    </span>{' '}
                                    MySQL Relational Pivot
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                Documentation
                            </h4>
                            <ul className="space-y-2 text-xs">
                                <li>
                                    <Link
                                        href="/shops"
                                        className="text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        Active Shop Directory
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/login"
                                        className="text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        Evaluation Logins
                                    </Link>
                                </li>
                                <li className="pt-2 font-mono text-[11px] text-muted-foreground/70">
                                    Assessment Deadline: Nov 11, 2026
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-10 flex flex-col items-center justify-between border-t border-border/60 pt-6 text-[11px] text-muted-foreground sm:flex-row">
                        <p>
                            © 2026 Small E-commerce Management Submission. Built
                            for candidate assessment.
                        </p>
                        <p className="mt-2 font-mono sm:mt-0">
                            Refined Anti-AI Slop Design System
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
