import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import {
    ArrowLeft,
    ShieldCheck,
    Truck,
    RefreshCw,
    Sparkles,
    Store,
    Check,
    PackageCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import StorefrontLayout from '@/layouts/storefront-layout';
import type { ShopProduct } from '@/types';

export default function ProductShow({
    shop,
    shopProduct,
    relatedProducts,
}: {
    shop: {
        id: number;
        name: string;
        slug: string;
        description: string | null;
        logo_url: string | null;
    };
    shopProduct: ShopProduct;
    relatedProducts: ShopProduct[];
}) {
    const [added, setAdded] = useState(false);
    const product = shopProduct.product;

    const isCustomPrice = shopProduct.custom_price !== null;
    const isCustomName = shopProduct.custom_name !== null;
    const isCustomDesc = shopProduct.custom_description !== null;
    const isCustomThumb = shopProduct.custom_thumbnail_url !== null;

    const handleAddToCart = () => {
        setAdded(true);
        setTimeout(() => setAdded(false), 2500);
    };

    return (
        <StorefrontLayout
            currentShopName={shop.name}
            currentShopSlug={shop.slug}
        >
            <Head title={`${shopProduct.effective_name} — ${shop.name}`} />

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {/* Back Link */}
                <div className="mb-6">
                    <Link
                        href={`/shops/${shop.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to {shop.name} Storefront
                    </Link>
                </div>

                {/* Main Product Layout */}
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
                    {/* Left Column: Product Image Gallery */}
                    <div className="space-y-4 lg:col-span-7">
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-zinc-100 shadow-xs sm:aspect-square dark:bg-zinc-900">
                            <img
                                src={shopProduct.effective_thumbnail_url}
                                alt={shopProduct.effective_name}
                                className="h-full w-full object-cover"
                            />

                            {/* Custom Thumbnail Pill Indicator */}
                            {isCustomThumb && (
                                <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-3 py-1 font-mono text-xs text-foreground shadow-xs backdrop-blur-md">
                                    <Sparkles className="h-3 w-3 text-amber-500" />
                                    <span>Custom {shop.name} Photo</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Shop-Specific Buying Box */}
                    <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
                        <div className="space-y-6">
                            {/* Shop Branding Attribution Card */}
                            <Link
                                href={`/shops/${shop.slug}`}
                                className="inline-flex items-center gap-3 rounded-xl border border-border bg-muted/30 p-2.5 transition-colors hover:bg-muted/60"
                            >
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-zinc-900 text-xs font-bold text-white">
                                    {shop.logo_url ? (
                                        <img
                                            src={shop.logo_url}
                                            alt={shop.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        shop.name.charAt(0)
                                    )}
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                                        Sold & Shipped By
                                    </span>
                                    <span className="flex items-center gap-1 text-xs font-semibold text-foreground">
                                        {shop.name}
                                        <Store className="h-3 w-3 text-blue-500" />
                                    </span>
                                </div>
                            </Link>

                            {/* Product Title & SKU */}
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Badge
                                        variant="outline"
                                        className="font-mono text-[10px] uppercase"
                                    >
                                        SKU: {product.sku}
                                    </Badge>
                                    {shopProduct.is_customized && (
                                        <Badge
                                            variant="secondary"
                                            className="border border-amber-200 bg-amber-50 font-mono text-[10px] text-amber-700 dark:bg-amber-950/40 dark:text-amber-400"
                                        >
                                            Store Customized
                                        </Badge>
                                    )}
                                </div>

                                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                                    {shopProduct.effective_name}
                                </h1>

                                {isCustomName && (
                                    <p className="font-mono text-[11px] text-muted-foreground">
                                        Master Catalog Title: {product.name}
                                    </p>
                                )}
                            </div>

                            {/* Pricing Box with Fallback Comparison */}
                            <div className="space-y-1 rounded-xl border border-border bg-card p-4">
                                <div className="flex items-baseline gap-3">
                                    <span className="text-3xl font-bold tracking-tight text-foreground tabular-nums">
                                        $
                                        {Number(
                                            shopProduct.effective_price,
                                        ).toFixed(2)}
                                    </span>

                                    {isCustomPrice && (
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-muted-foreground tabular-nums line-through">
                                                $
                                                {Number(
                                                    product.base_price,
                                                ).toFixed(2)}{' '}
                                                MSRP
                                            </span>
                                            <span className="rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 font-mono text-[11px] text-emerald-600 dark:bg-emerald-950/40">
                                                {shop.name} Pricing
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <p className="text-[11px] text-muted-foreground">
                                    Taxes included. Standard shipping calculated
                                    at checkout.
                                </p>
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                    Product Description
                                </h3>
                                <p className="text-xs leading-relaxed text-foreground/90 sm:text-sm">
                                    {shopProduct.effective_description}
                                </p>
                                {isCustomDesc && (
                                    <div className="space-y-0.5 rounded-md border border-border bg-muted/40 p-2.5 text-[11px] text-muted-foreground">
                                        <span className="font-semibold text-foreground">
                                            Catalog Base Note:
                                        </span>
                                        <p className="italic">
                                            {product.description}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Stock & Availability */}
                            <div className="flex items-center gap-2 text-xs">
                                <span
                                    className={`h-2 w-2 rounded-full ${shopProduct.stock > 0 ? 'bg-emerald-500' : 'bg-red-500'}`}
                                />
                                <span className="font-medium">
                                    {shopProduct.stock > 0
                                        ? `${shopProduct.stock} units currently in stock at ${shop.name}`
                                        : 'Currently Sold Out'}
                                </span>
                            </div>

                            {/* Action Button */}
                            <div className="pt-2">
                                <Button
                                    size="lg"
                                    onClick={handleAddToCart}
                                    disabled={shopProduct.stock <= 0}
                                    className="h-12 w-full gap-2 bg-zinc-900 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
                                >
                                    {added ? (
                                        <>
                                            <Check className="h-4 w-4 text-emerald-400" />
                                            <span>Added to Bag</span>
                                        </>
                                    ) : (
                                        <>
                                            <PackageCheck className="h-4 w-4" />
                                            <span>
                                                Add to Cart — $
                                                {Number(
                                                    shopProduct.effective_price,
                                                ).toFixed(2)}
                                            </span>
                                        </>
                                    )}
                                </Button>
                            </div>

                            {/* Trust Badges */}
                            <div className="grid grid-cols-3 gap-3 border-t border-border pt-4 text-center">
                                <div className="space-y-1">
                                    <Truck className="mx-auto h-4 w-4 text-muted-foreground" />
                                    <span className="block text-[11px] font-medium text-foreground">
                                        Fast Dispatch
                                    </span>
                                    <span className="block text-[10px] text-muted-foreground">
                                        Ships in 24h
                                    </span>
                                </div>
                                <div className="space-y-1">
                                    <ShieldCheck className="mx-auto h-4 w-4 text-muted-foreground" />
                                    <span className="block text-[11px] font-medium text-foreground">
                                        Authentic
                                    </span>
                                    <span className="block text-[10px] text-muted-foreground">
                                        Verified catalog
                                    </span>
                                </div>
                                <div className="space-y-1">
                                    <RefreshCw className="mx-auto h-4 w-4 text-muted-foreground" />
                                    <span className="block text-[11px] font-medium text-foreground">
                                        30-Day Returns
                                    </span>
                                    <span className="block text-[10px] text-muted-foreground">
                                        Zero hassle
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products from the SAME Shop */}
                {relatedProducts && relatedProducts.length > 0 && (
                    <div className="mt-20 border-t border-border pt-10">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold tracking-tight text-foreground">
                                    More from {shop.name}
                                </h2>
                                <p className="text-xs text-muted-foreground">
                                    Other curated listings in this storefront
                                </p>
                            </div>
                            <Link href={`/shops/${shop.slug}`}>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="text-xs"
                                >
                                    View Full Shop Catalog
                                </Button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                            {relatedProducts.map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/shops/${shop.slug}/products/${item.product.slug}`}
                                    className="group overflow-hidden rounded-xl border border-border bg-card p-3 transition-all hover:border-foreground/30"
                                >
                                    <div className="mb-3 aspect-square overflow-hidden rounded-lg bg-muted">
                                        <img
                                            src={item.effective_thumbnail_url}
                                            alt={item.effective_name}
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    </div>
                                    <h4 className="line-clamp-1 text-xs font-semibold text-foreground group-hover:text-blue-500">
                                        {item.effective_name}
                                    </h4>
                                    <span className="mt-1 block text-xs font-bold text-foreground tabular-nums">
                                        $
                                        {Number(item.effective_price).toFixed(
                                            2,
                                        )}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </StorefrontLayout>
    );
}
