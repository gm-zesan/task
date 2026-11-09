import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    Store,
    Search,
    ArrowRight,
    Package,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import StorefrontLayout from '@/layouts/storefront-layout';
import type { PaginatedData, Shop } from '@/types';

export default function ShopIndex({
    shops,
    filters = {},
}: {
    shops?: PaginatedData<Shop>;
    filters?: { search?: string | null };
}) {
    const [search, setSearch] = useState(filters?.search ?? '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/shops',
            { search },
            { preserveState: true, replace: true },
        );
    };

    const handleQuickFilter = (keyword: string) => {
        setSearch(keyword);
        router.get(
            '/shops',
            { search: keyword },
            { preserveState: true, replace: true },
        );
    };

    const shopList = shops?.data ?? [];
    const totalCount = shops?.total ?? 0;

    return (
        <StorefrontLayout transparentHeader={true}>
            <Head title="Verified Independent Shops — Shared Catalog" />

            {/* Premium Editorial Hero Banner with Transparent Header Integration & Smooth Ambient Animation */}
            <div className="relative flex min-h-[500px] sm:min-h-[560px] items-center justify-center overflow-hidden border-b border-border bg-zinc-950 pb-14 pt-24 sm:pt-36 sm:pb-20">
                {/* Background Hero Image with Slow Ken Burns Zoom Animation - Lighter Opacity */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=2400&auto=format&fit=crop&q=90"
                        alt="Architectural Minimalist Showroom"
                        className="h-full w-full object-cover object-center opacity-60 animate-hero-zoom select-none pointer-events-none"
                    />

                    {/* Ambient Soft Glow Mesh Spheres */}
                    <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl animate-hero-glow pointer-events-none" />
                    <div
                        className="absolute -bottom-24 -right-24 h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-3xl animate-hero-glow pointer-events-none"
                        style={{ animationDelay: '4s' }}
                    />

                    {/* Softened Contrast Gradients for Brighter Background & Clean Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/45 to-zinc-950/15" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(9,9,11,0.5)_100%)]" />
                </div>

                {/* Hero Foreground Content */}
                <div className="relative z-10 mx-auto max-w-4xl space-y-6 px-4 py-8 text-center sm:px-6 sm:py-12 lg:px-8">
                    {/* Editorial Main Title */}
                    <h1 className="mx-auto max-w-3xl text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl drop-shadow-sm">
                        Curated independent storefronts sharing a unified
                        catalog.
                    </h1>

                    {/* Subtitle */}
                    <p className="mx-auto max-w-2xl text-sm leading-relaxed font-normal text-zinc-200 sm:text-base drop-shadow-xs">
                        Every merchant curates from our global master catalog
                        with bespoke pricing, distinct photography, and
                        personalized marketing—with strict customer isolation.
                    </p>

                    {/* Glassmorphic Search Bar with Glow */}
                    <form
                        onSubmit={handleSearch}
                        className="mx-auto max-w-lg pt-2"
                    >
                        <div className="relative flex items-center rounded-2xl border border-white/25 bg-black/30 p-1.5 shadow-2xl backdrop-blur-xl transition-all focus-within:border-white/50 focus-within:ring-2 focus-within:ring-white/20">
                            <Search className="ml-3 h-4 w-4 shrink-0 text-zinc-300" />
                            <Input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search storefronts by name, curation, or style..."
                                className="h-10 border-0 bg-transparent px-3 text-xs text-white placeholder:text-zinc-300 focus-visible:ring-0 focus-visible:ring-offset-0 sm:text-sm"
                            />
                            <Button
                                type="submit"
                                size="sm"
                                className="h-9 shrink-0 rounded-xl bg-white px-5 text-xs font-semibold text-zinc-950 shadow-md transition-transform hover:bg-zinc-100 active:scale-95"
                            >
                                Explore
                            </Button>
                        </div>

                        {/* Quick Filter Tags */}
                        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[11px] text-zinc-300">
                            <span className="font-mono text-zinc-400">
                                Popular:
                            </span>
                            {[
                                'Lumina Studio',
                                'Artisan Living',
                                'Nordic',
                                'Ceramics',
                            ].map((tag) => (
                                <button
                                    key={tag}
                                    type="button"
                                    onClick={() => handleQuickFilter(tag)}
                                    className="cursor-pointer rounded-full border border-white/15 bg-black/25 px-2.5 py-0.5 font-mono text-zinc-200 backdrop-blur-sm transition-colors hover:bg-white/20"
                                >
                                    #{tag}
                                </button>
                            ))}
                        </div>
                    </form>
                </div>
            </div>

            {/* Shops Grid Section */}
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-col justify-between gap-4 border-b border-border/80 pb-6 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground">
                            <Store className="h-5 w-5 text-muted-foreground" />
                            Registered Merchant Storefronts
                        </h2>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            Showing {totalCount} active verified independent
                            shops
                        </p>
                    </div>

                    {search && (
                        <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-muted-foreground">
                                Filtered by: "
                                <strong className="text-foreground">
                                    {search}
                                </strong>
                                "
                            </span>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    setSearch('');
                                    router.get('/shops');
                                }}
                                className="h-7 text-xs"
                            >
                                Reset Filter
                            </Button>
                        </div>
                    )}
                </div>

                {shopList.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border bg-card py-24 text-center">
                        <Store className="mx-auto mb-3 h-12 w-12 text-muted-foreground/30" />
                        <h3 className="text-sm font-semibold text-foreground">
                            No shops found
                        </h3>
                        <p className="mx-auto mt-1 max-w-sm text-xs text-muted-foreground">
                            No active storefronts matched your search query. Try
                            another keyword or reset the filter.
                        </p>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                                setSearch('');
                                router.get('/shops');
                            }}
                            className="mt-4 text-xs"
                        >
                            View All Shops
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {shopList.map((shop) => (
                            <Link
                                key={shop.id}
                                href={`/shops/${shop.slug}`}
                                className="group block overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-foreground/30 hover:shadow-xl"
                            >
                                {/* Banner Photo with Aspect Ratio */}
                                <div className="relative h-44 w-full overflow-hidden bg-muted">
                                    {shop.banner_url ? (
                                        <img
                                            src={shop.banner_url}
                                            alt={shop.name}
                                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-zinc-900 font-mono text-xs text-muted-foreground/40">
                                            No Banner Image
                                        </div>
                                    )}

                                    {/* Gradient overlay for banner */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />

                                    {/* Products Count Badge */}
                                    <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 rounded-full border border-border/80 bg-background/90 px-3 py-1 font-mono text-[11px] font-medium text-foreground shadow-sm backdrop-blur-md">
                                        <Package className="h-3 w-3 text-muted-foreground" />
                                        <span>
                                            {shop.shop_products_count ??
                                                shop.products_count ??
                                                0}{' '}
                                            Products
                                        </span>
                                    </div>
                                </div>

                                {/* Card Body */}
                                <div className="relative p-6">
                                    {/* Logo Avatar Floating Over Banner */}
                                    <div className="relative z-10 -mt-12 mb-3.5 h-14 w-14 overflow-hidden rounded-xl border-2 border-background bg-card shadow-md transition-transform group-hover:-translate-y-0.5">
                                        {shop.logo_url ? (
                                            <img
                                                src={shop.logo_url}
                                                alt={shop.name}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-base font-bold text-white">
                                                {shop.name
                                                    ? shop.name.charAt(0)
                                                    : 'S'}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-start justify-between gap-3">
                                        <div className="space-y-0.5">
                                            <h3 className="text-base font-bold text-foreground transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                                {shop.name}
                                            </h3>
                                            <span className="block font-mono text-[11px] text-muted-foreground">
                                                /shops/{shop.slug}
                                            </span>
                                        </div>

                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors group-hover:bg-zinc-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-zinc-900">
                                            <ArrowRight className="h-3.5 w-3.5" />
                                        </div>
                                    </div>

                                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                        {shop.description ||
                                            'Curated independent storefront offering high-quality design pieces.'}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5 text-[11px] text-muted-foreground">
                                        <span>
                                            Curated by:{' '}
                                            <strong className="font-medium text-foreground">
                                                {shop.owner?.name ?? 'Merchant'}
                                            </strong>
                                        </span>
                                        <span className="flex items-center gap-1.5 font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                            Active Store
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </StorefrontLayout>
    );
}
