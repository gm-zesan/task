import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    Store,
    Search,
    SlidersHorizontal,
    ArrowLeft,
    Sparkles,
    CheckCircle2,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import StorefrontLayout from '@/layouts/storefront-layout';
import type { PaginatedData, ShopProduct } from '@/types';

export default function ShopShow({
    shop,
    products,
    filters,
}: {
    shop: {
        id: number;
        name: string;
        slug: string;
        description: string | null;
        logo_url: string | null;
        banner_url: string | null;
        owner?: { name?: string };
    };
    products: PaginatedData<ShopProduct>;
    filters: { search?: string; sort?: string };
}) {
    const [search, setSearch] = useState(filters.search || '');
    const [sort, setSort] = useState(filters.sort || 'latest');

    const handleFilter = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        router.get(
            `/shops/${shop.slug}`,
            { search, sort },
            { preserveState: true, replace: true },
        );
    };

    const handleSortChange = (newSort: string) => {
        setSort(newSort);
        router.get(
            `/shops/${shop.slug}`,
            { search, sort: newSort },
            { preserveState: true, replace: true },
        );
    };

    return (
        <StorefrontLayout
            currentShopName={shop.name}
            currentShopSlug={shop.slug}
        >
            <Head title={`${shop.name} — Curated Storefront`} />

            {/* Shop Hero Banner */}
            <div className="relative border-b border-border bg-card">
                {/* Banner Background */}
                <div className="relative h-48 w-full overflow-hidden bg-muted sm:h-64">
                    {shop.banner_url ? (
                        <img
                            src={shop.banner_url}
                            alt={shop.name}
                            className="h-full w-full object-cover brightness-95 filter"
                        />
                    ) : (
                        <div className="h-full w-full bg-zinc-900" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
                </div>

                {/* Shop Profile Header */}
                <div className="relative z-10 mx-auto -mt-16 max-w-7xl px-4 pb-8 sm:-mt-20 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div className="flex items-end gap-4">
                            {/* Shop Logo Avatar */}
                            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-4 border-background bg-card shadow-md sm:h-24 sm:w-24">
                                {shop.logo_url ? (
                                    <img
                                        src={shop.logo_url}
                                        alt={shop.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-2xl font-bold text-white">
                                        {shop.name.charAt(0)}
                                    </div>
                                )}
                            </div>

                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                                        {shop.name}
                                    </h1>
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                                </div>
                                <p className="font-mono text-xs text-muted-foreground">
                                    Curated by{' '}
                                    <strong className="text-foreground">
                                        {shop.owner?.name ?? 'Merchant'}
                                    </strong>{' '}
                                    • {products.total} Products Listed
                                </p>
                            </div>
                        </div>

                        {/* Back to Directory */}
                        <div>
                            <Link href="/shops">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="gap-1.5 bg-background text-xs"
                                >
                                    <ArrowLeft className="h-3.5 w-3.5" />
                                    All Shops
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {shop.description && (
                        <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {shop.description}
                        </p>
                    )}
                </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="sticky top-16 z-30 border-b border-border bg-background">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3.5 sm:flex-row sm:px-6 lg:px-8">
                    {/* Search */}
                    <form
                        onSubmit={handleFilter}
                        className="relative w-full sm:w-72"
                    >
                        <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search in this shop..."
                            className="h-9 bg-muted/40 pl-8 text-xs"
                        />
                    </form>

                    {/* Sorting Controls */}
                    <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
                        <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                            Sort:
                        </span>
                        <select
                            value={sort}
                            onChange={(e) => handleSortChange(e.target.value)}
                            className="h-9 rounded-md border border-input bg-muted/40 px-3 text-xs font-medium text-foreground focus:ring-1 focus:ring-ring focus:outline-none"
                        >
                            <option value="latest">Newest Arrivals</option>
                            <option value="price_asc">
                                Price: Low to High
                            </option>
                            <option value="price_desc">
                                Price: High to Low
                            </option>
                            <option value="name_asc">Name: A to Z</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Products Grid */}
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                {products.data.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border bg-card py-24 text-center">
                        <Store className="mx-auto mb-3 h-10 w-10 text-muted-foreground/30" />
                        <h3 className="text-sm font-semibold text-foreground">
                            No products available
                        </h3>
                        <p className="mx-auto mt-1 max-w-sm text-xs text-muted-foreground">
                            {search
                                ? 'No products matched your search term in this shop.'
                                : `${shop.name} has not listed any published products yet. Check back soon!`}
                        </p>
                        {search && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    setSearch('');
                                    router.get(`/shops/${shop.slug}`);
                                }}
                                className="mt-4 text-xs"
                            >
                                Clear Search
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                        {products.data.map((item) => {
                            const isDiscounted =
                                item.custom_price !== null &&
                                Number(item.custom_price) <
                                    Number(item.product.base_price);

                            return (
                                <Link
                                    key={item.id}
                                    href={`/shops/${shop.slug}/products/${item.product.slug}`}
                                    className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-foreground/30 hover:shadow-md"
                                >
                                    {/* 4:5 Aspect Ratio Image Container */}
                                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                                        <img
                                            src={item.effective_thumbnail_url}
                                            alt={item.effective_name}
                                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                        />

                                        {/* Custom Override Badges */}
                                        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
                                            {item.is_customized && (
                                                <Badge
                                                    variant="secondary"
                                                    className="border border-border/80 bg-background/90 px-2 py-0.5 font-mono text-[10px] text-foreground shadow-xs backdrop-blur-md"
                                                >
                                                    <Sparkles className="mr-1 h-2.5 w-2.5 text-amber-500" />
                                                    Shop Custom
                                                </Badge>
                                            )}

                                            {isDiscounted && (
                                                <Badge className="bg-emerald-600 px-2 py-0.5 font-mono text-[10px] text-white">
                                                    Special Price
                                                </Badge>
                                            )}
                                        </div>

                                        {/* Stock indicator */}
                                        <div className="absolute right-2.5 bottom-2.5 rounded border border-border bg-background/85 px-2 py-0.5 font-mono text-[10px] text-muted-foreground backdrop-blur-md">
                                            {item.stock > 0
                                                ? `${item.stock} in stock`
                                                : 'Out of stock'}
                                        </div>
                                    </div>

                                    {/* Product Meta */}
                                    <div className="flex flex-1 flex-col justify-between p-4">
                                        <div className="space-y-1">
                                            <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                                                SKU: {item.product.sku}
                                            </span>
                                            <h3 className="line-clamp-1 text-sm font-medium text-foreground transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                                {item.effective_name}
                                            </h3>
                                            <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                                {item.effective_description}
                                            </p>
                                        </div>

                                        <div className="mt-4 flex items-baseline justify-between border-t border-border/60 pt-3">
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-base font-semibold text-foreground tabular-nums">
                                                    $
                                                    {Number(
                                                        item.effective_price,
                                                    ).toFixed(2)}
                                                </span>
                                                {item.custom_price !== null && (
                                                    <span className="text-xs text-muted-foreground tabular-nums line-through">
                                                        $
                                                        {Number(
                                                            item.product
                                                                .base_price,
                                                        ).toFixed(2)}
                                                    </span>
                                                )}
                                            </div>

                                            <span className="text-[11px] font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                                                Details →
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}

                {/* Pagination */}
                {products.links && products.links.length > 3 && (
                    <div className="mt-12 flex items-center justify-center gap-1">
                        {products.links.map((link, idx) => (
                            <Link
                                key={idx}
                                href={link.url || '#'}
                                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                                    link.active
                                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                        : link.url
                                          ? 'border border-border bg-card text-muted-foreground hover:bg-muted'
                                          : 'pointer-events-none text-muted-foreground opacity-40'
                                }`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </StorefrontLayout>
    );
}
