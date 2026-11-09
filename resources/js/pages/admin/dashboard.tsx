import { Head, Link } from '@inertiajs/react';
import {
    Store,
    Boxes,
    Users,
    Package,
    CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import AdminLayout from '@/layouts/admin-layout';
import type { Product, Shop } from '@/types';

export default function AdminDashboard({
    metrics,
    recentShops,
    recentProducts,
}: {
    metrics: {
        totalShops: number;
        activeShops: number;
        totalCatalogProducts: number;
        totalShopOwners: number;
        totalListings: number;
    };
    recentShops: Shop[];
    recentProducts: Product[];
}) {
    return (
        <AdminLayout
            title="System Administration Dashboard"
            action={
                <div className="flex items-center gap-2">
                    <Link href="/admin/shops">
                        <Button
                            size="sm"
                            variant="outline"
                            className="gap-1.5 bg-background text-xs"
                        >
                            <Store className="h-3.5 w-3.5 text-blue-500" />
                            Manage Shops
                        </Button>
                    </Link>
                    <Link href="/admin/products">
                        <Button
                            size="sm"
                            className="gap-1.5 bg-zinc-900 text-xs text-white dark:bg-zinc-100 dark:text-zinc-900"
                        >
                            <Boxes className="h-3.5 w-3.5" />
                            Master Catalog
                        </Button>
                    </Link>
                </div>
            }
        >
            <Head title="Admin Dashboard" />

            <div className="space-y-8">
                {/* Metric Cards Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    <div className="space-y-2 rounded-xl border border-border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium">
                                Total Registered Shops
                            </span>
                            <Store className="h-4 w-4 text-blue-500" />
                        </div>
                        <div className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                            {metrics.totalShops}
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                            {metrics.activeShops} currently active
                        </p>
                    </div>

                    <div className="space-y-2 rounded-xl border border-border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium">
                                Shared Master Catalog
                            </span>
                            <Boxes className="h-4 w-4 text-purple-500" />
                        </div>
                        <div className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                            {metrics.totalCatalogProducts}
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                            Products in universal pool
                        </p>
                    </div>

                    <div className="space-y-2 rounded-xl border border-border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium">
                                Shop Owners
                            </span>
                            <Users className="h-4 w-4 text-emerald-500" />
                        </div>
                        <div className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                            {metrics.totalShopOwners}
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                            Registered merchant users
                        </p>
                    </div>

                    <div className="space-y-2 rounded-xl border border-border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium">
                                Storefront Listings
                            </span>
                            <Package className="h-4 w-4 text-amber-500" />
                        </div>
                        <div className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
                            {metrics.totalListings}
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                            Total adoptions across shops
                        </p>
                    </div>

                    <div className="space-y-2 rounded-xl border border-border bg-card p-5">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="text-xs font-medium">
                                Platform Health
                            </span>
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        </div>
                        <div className="text-base font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
                            100% Operational
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                            All database pivots synced
                        </p>
                    </div>
                </div>

                {/* Split Overview Tables */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    {/* Recent Shops */}
                    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                        <div className="flex items-center justify-between border-b border-border p-5">
                            <div>
                                <h3 className="text-sm font-semibold text-foreground">
                                    Registered Merchant Shops
                                </h3>
                                <p className="text-xs text-muted-foreground">
                                    Storefronts on the platform
                                </p>
                            </div>
                            <Link href="/admin/shops">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-xs"
                                >
                                    View All ({metrics.totalShops}) →
                                </Button>
                            </Link>
                        </div>

                        <div className="divide-y divide-border/60">
                            {recentShops.map((shop) => (
                                <div
                                    key={shop.id}
                                    className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-muted/30"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                                            {shop.logo_url ? (
                                                <img
                                                    src={shop.logo_url}
                                                    alt={shop.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-xs font-bold text-white">
                                                    {shop.name.charAt(0)}
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h4 className="text-xs font-semibold text-foreground">
                                                    {shop.name}
                                                </h4>
                                                <Badge className="px-1 py-0 font-mono text-[9px]">
                                                    {shop.status}
                                                </Badge>
                                            </div>
                                            <span className="block font-mono text-[11px] text-muted-foreground">
                                                Owner:{' '}
                                                {shop.owner?.name ??
                                                    'Unassigned'}{' '}
                                                •{' '}
                                                {shop.shop_products_count ?? 0}{' '}
                                                items
                                            </span>
                                        </div>
                                    </div>

                                    <a
                                        href={`/shops/${shop.slug}`}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="h-7 text-xs"
                                        >
                                            Visit
                                        </Button>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Products */}
                    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                        <div className="flex items-center justify-between border-b border-border p-5">
                            <div>
                                <h3 className="text-sm font-semibold text-foreground">
                                    Shared Catalog Master Products
                                </h3>
                                <p className="text-xs text-muted-foreground">
                                    Universal products pool
                                </p>
                            </div>
                            <Link href="/admin/products">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-xs"
                                >
                                    Manage ({metrics.totalCatalogProducts}) →
                                </Button>
                            </Link>
                        </div>

                        <div className="divide-y divide-border/60">
                            {recentProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-muted/30"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                                            <img
                                                src={product.thumbnail_url}
                                                alt={product.name}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="line-clamp-1 text-xs font-semibold text-foreground">
                                                {product.name}
                                            </h4>
                                            <span className="block font-mono text-[11px] text-muted-foreground">
                                                SKU: {product.sku} • Base MSRP:
                                                $
                                                {Number(
                                                    product.base_price,
                                                ).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <span className="block text-xs font-medium text-foreground">
                                            Adopted by{' '}
                                            {product.shop_products_count ?? 0}{' '}
                                            shop(s)
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
