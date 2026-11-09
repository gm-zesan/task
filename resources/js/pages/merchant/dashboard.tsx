import { Head, Link } from '@inertiajs/react';
import {
    Package,
    Boxes,
    Sparkles,
    CheckCircle,
    Store,
    ArrowRight,
    PlusCircle,
    Edit3,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import MerchantLayout from '@/layouts/merchant-layout';
import type { ShopProduct } from '@/types';

export default function MerchantDashboard({
    shop,
    metrics,
    recentListings,
}: {
    shop: {
        id: number;
        name: string;
        slug: string;
        status: string;
        logo_url: string | null;
        banner_url: string | null;
    };
    metrics: {
        totalListings: number;
        publishedListings: number;
        customizedListings: number;
        totalCatalogProducts: number;
        availableToAdopt: number;
    };
    recentListings: ShopProduct[];
}) {
    return (
        <MerchantLayout
            title="Merchant Overview"
            action={
                <div className="flex items-center gap-2">
                    <Link href="/merchant/catalog">
                        <Button
                            size="sm"
                            className="gap-1.5 bg-zinc-900 text-xs text-white dark:bg-zinc-100 dark:text-zinc-900"
                        >
                            <Boxes className="h-3.5 w-3.5" />
                            Browse Shared Catalog
                        </Button>
                    </Link>
                </div>
            }
        >
            <Head title="Merchant Dashboard" />

            <div className="space-y-8">
                {/* Store Profile Highlight Card */}
                <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-card p-6 shadow-xs md:flex-row md:items-center">
                    <div className="flex items-center gap-4">
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border bg-muted shadow-xs">
                            {shop.logo_url ? (
                                <img
                                    src={shop.logo_url}
                                    alt={shop.name}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-xl font-bold text-white">
                                    {shop.name.charAt(0)}
                                </div>
                            )}
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center gap-2">
                                <h2 className="text-lg font-bold text-foreground">
                                    {shop.name}
                                </h2>
                                <Badge className="border border-emerald-500/20 bg-emerald-500/10 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                                    {shop.status.toUpperCase()}
                                </Badge>
                            </div>
                            <p className="font-mono text-xs text-muted-foreground">
                                Storefront URL:{' '}
                                <span className="text-foreground">
                                    /shops/{shop.slug}
                                </span>
                            </p>
                        </div>
                    </div>

                    <div className="flex w-full items-center gap-3 md:w-auto">
                        <a
                            href={`/shops/${shop.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="w-full md:w-auto"
                        >
                            <Button
                                variant="outline"
                                size="sm"
                                className="w-full gap-1.5 text-xs"
                            >
                                <Store className="h-3.5 w-3.5 text-emerald-500" />
                                Open Live Customer Storefront
                            </Button>
                        </a>
                        <Link
                            href="/merchant/settings"
                            className="w-full md:w-auto"
                        >
                            <Button
                                variant="outline"
                                size="sm"
                                className="w-full text-xs"
                            >
                                Shop Settings
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* KPI Metrics Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-2 rounded-xl border border-border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium">
                                My Shop Listings
                            </span>
                            <Package className="h-4 w-4 text-blue-500" />
                        </div>
                        <div className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                            {metrics.totalListings}
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                            Total items currently adopted into your store
                        </p>
                    </div>

                    <div className="space-y-2 rounded-xl border border-border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium">
                                Live Customer Products
                            </span>
                            <CheckCircle className="h-4 w-4 text-emerald-500" />
                        </div>
                        <div className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                            {metrics.publishedListings}
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                            Published and visible to visiting shoppers
                        </p>
                    </div>

                    <div className="space-y-2 rounded-xl border border-border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium">
                                Customized Overrides
                            </span>
                            <Sparkles className="h-4 w-4 text-amber-500" />
                        </div>
                        <div className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                            {metrics.customizedListings}
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                            Products with custom prices, photos, or descriptions
                        </p>
                    </div>

                    <div className="space-y-2 rounded-xl border border-border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium">
                                Available in Shared Pool
                            </span>
                            <Boxes className="h-4 w-4 text-purple-500" />
                        </div>
                        <div className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                            {metrics.availableToAdopt}
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                            Catalog products ready for 1-click adoption
                        </p>
                    </div>
                </div>

                {/* Quick Action Banners */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-gradient-to-br from-card to-muted/30 p-6">
                        <div className="space-y-1">
                            <h3 className="text-sm font-semibold text-foreground">
                                Explore Shared Catalog
                            </h3>
                            <p className="max-w-sm text-xs text-muted-foreground">
                                Browse items added by other merchants or
                                administrators. Adopt items into your store with
                                one click.
                            </p>
                        </div>
                        <Link href="/merchant/catalog">
                            <Button
                                size="sm"
                                variant="outline"
                                className="shrink-0 gap-1.5 bg-background text-xs"
                            >
                                <span>Browse Pool</span>
                                <ArrowRight className="h-3 w-3" />
                            </Button>
                        </Link>
                    </div>

                    <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-gradient-to-br from-card to-muted/30 p-6">
                        <div className="space-y-1">
                            <h3 className="text-sm font-semibold text-foreground">
                                Contribute a New Product
                            </h3>
                            <p className="max-w-sm text-xs text-muted-foreground">
                                Create an item that automatically appears in
                                your shop while joining the shared global
                                catalog.
                            </p>
                        </div>
                        <Link href="/merchant/catalog/create">
                            <Button
                                size="sm"
                                className="shrink-0 gap-1.5 bg-zinc-900 text-xs text-white dark:bg-zinc-100 dark:text-zinc-900"
                            >
                                <PlusCircle className="h-3.5 w-3.5" />
                                <span>Add Product</span>
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Recent Shop Inventory Table */}
                <div className="overflow-hidden rounded-xl border border-border bg-card">
                    <div className="flex items-center justify-between border-b border-border p-5">
                        <div>
                            <h3 className="text-sm font-semibold text-foreground">
                                Recent Shop Listings
                            </h3>
                            <p className="text-xs text-muted-foreground">
                                Products currently active in {shop.name}
                            </p>
                        </div>
                        <Link href="/merchant/products">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-xs text-muted-foreground hover:text-foreground"
                            >
                                View All ({metrics.totalListings}) →
                            </Button>
                        </Link>
                    </div>

                    {recentListings.length === 0 ? (
                        <div className="py-12 text-center text-xs text-muted-foreground">
                            You have not added any products yet. Browse the
                            Shared Catalog to get started!
                        </div>
                    ) : (
                        <div className="divide-y divide-border/60">
                            {recentListings.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-muted/30"
                                >
                                    <div className="flex items-center gap-3.5">
                                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                                            <img
                                                src={
                                                    item.effective_thumbnail_url
                                                }
                                                alt={item.effective_name}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h4 className="text-xs font-semibold text-foreground">
                                                    {item.effective_name}
                                                </h4>
                                                {item.is_customized && (
                                                    <span className="py-0.2 rounded border border-amber-500/20 bg-amber-500/10 px-1.5 font-mono text-[10px] text-amber-600 dark:text-amber-400">
                                                        Customized
                                                    </span>
                                                )}
                                            </div>
                                            <span className="font-mono text-[11px] text-muted-foreground">
                                                SKU: {item.product.sku} • Stock:{' '}
                                                {item.stock}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <span className="block text-xs font-semibold text-foreground tabular-nums">
                                                $
                                                {Number(
                                                    item.effective_price,
                                                ).toFixed(2)}
                                            </span>
                                            {item.custom_price !== null && (
                                                <span className="block text-[10px] text-muted-foreground tabular-nums line-through">
                                                    $
                                                    {Number(
                                                        item.product.base_price,
                                                    ).toFixed(2)}
                                                </span>
                                            )}
                                        </div>

                                        <Link
                                            href={`/merchant/products/${item.id}/edit`}
                                        >
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="h-8 gap-1 text-xs"
                                            >
                                                <Edit3 className="h-3 w-3" />
                                                Edit Overrides
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </MerchantLayout>
    );
}
