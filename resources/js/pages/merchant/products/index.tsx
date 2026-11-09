import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    Package,
    Search,
    Edit3,
    Trash2,
    Boxes,
    ExternalLink,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import MerchantLayout from '@/layouts/merchant-layout';
import type { PaginatedData, ShopProduct } from '@/types';

export default function MerchantProductsIndex({
    products,
    filters,
    shop,
}: {
    products: PaginatedData<ShopProduct>;
    filters: { search?: string };
    shop: { id: number; name: string; slug: string };
}) {
    const [search, setSearch] = useState(filters.search || '');
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/merchant/products',
            { search },
            { preserveState: true, replace: true },
        );
    };

    const handleDelete = (shopProduct: ShopProduct) => {
        if (
            confirm(
                `Are you sure you want to remove "${shopProduct.effective_name}" from your shop? (It will remain safe in the Shared Catalog)`,
            )
        ) {
            setDeletingId(shopProduct.id);
            router.delete(`/merchant/products/${shopProduct.id}`, {
                preserveScroll: true,
                onFinish: () => setDeletingId(null),
            });
        }
    };

    return (
        <MerchantLayout
            title="My Shop Inventory"
            action={
                <Link href="/merchant/catalog">
                    <Button
                        size="sm"
                        className="gap-1.5 bg-zinc-900 text-xs text-white dark:bg-zinc-100 dark:text-zinc-900"
                    >
                        <Boxes className="h-3.5 w-3.5" />
                        <span>Add from Shared Catalog</span>
                    </Button>
                </Link>
            }
        >
            <Head title="My Shop Listings" />

            <div className="space-y-6">
                {/* Search Bar & Stats */}
                <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">
                            Total:{' '}
                            <strong className="text-foreground">
                                {products.total}
                            </strong>{' '}
                            products listed in {shop.name}
                        </span>
                    </div>

                    <form
                        onSubmit={handleSearch}
                        className="relative w-full sm:w-72"
                    >
                        <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Filter by title or SKU..."
                            className="h-9 bg-card pl-8 text-xs"
                        />
                    </form>
                </div>

                {/* Table Container */}
                <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                    {products.data.length === 0 ? (
                        <div className="py-20 text-center">
                            <Package className="mx-auto mb-3 h-10 w-10 text-muted-foreground/30" />
                            <h3 className="text-sm font-semibold text-foreground">
                                No listings found
                            </h3>
                            <p className="mx-auto mt-1 max-w-sm text-xs text-muted-foreground">
                                {search
                                    ? 'No listings matched your search.'
                                    : 'Your shop currently has 0 active product listings.'}
                            </p>
                            <Link
                                href="/merchant/catalog"
                                className="mt-4 inline-block"
                            >
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="gap-1.5 text-xs"
                                >
                                    <Boxes className="h-3.5 w-3.5" />
                                    Explore Shared Catalog
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[300px]">
                                        Product / Listing
                                    </TableHead>
                                    <TableHead>Shop Effective Price</TableHead>
                                    <TableHead>Custom Overrides</TableHead>
                                    <TableHead>Stock</TableHead>
                                    <TableHead>Customer Status</TableHead>
                                    <TableHead className="text-right">
                                        Actions
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {products.data.map((item) => {
                                    const hasCustomPrice =
                                        item.custom_price !== null;
                                    const hasCustomName =
                                        item.custom_name !== null;
                                    const hasCustomDesc =
                                        item.custom_description !== null;
                                    const hasCustomThumb =
                                        item.custom_thumbnail_url !== null;

                                    return (
                                        <TableRow key={item.id}>
                                            {/* Product Column */}
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                                                        <img
                                                            src={
                                                                item.effective_thumbnail_url
                                                            }
                                                            alt={
                                                                item.effective_name
                                                            }
                                                            className="h-full w-full object-cover"
                                                        />
                                                    </div>
                                                    <div className="space-y-0.5">
                                                        <div className="line-clamp-1 text-xs font-semibold text-foreground">
                                                            {
                                                                item.effective_name
                                                            }
                                                        </div>
                                                        <span className="block font-mono text-[10px] text-muted-foreground">
                                                            SKU:{' '}
                                                            {item.product.sku}
                                                        </span>
                                                    </div>
                                                </div>
                                            </TableCell>

                                            {/* Price Column */}
                                            <TableCell>
                                                <div className="space-y-0.5">
                                                    <span className="block text-xs font-bold text-foreground tabular-nums">
                                                        $
                                                        {Number(
                                                            item.effective_price,
                                                        ).toFixed(2)}
                                                    </span>
                                                    {hasCustomPrice ? (
                                                        <span className="block font-mono text-[10px] text-muted-foreground tabular-nums line-through">
                                                            MSRP: $
                                                            {Number(
                                                                item.product
                                                                    .base_price,
                                                            ).toFixed(2)}
                                                        </span>
                                                    ) : (
                                                        <span className="font-mono text-[10px] text-muted-foreground">
                                                            (Catalog MSRP)
                                                        </span>
                                                    )}
                                                </div>
                                            </TableCell>

                                            {/* Overrides Badges */}
                                            <TableCell>
                                                <div className="flex max-w-[220px] flex-wrap gap-1">
                                                    {item.is_customized ? (
                                                        <>
                                                            {hasCustomPrice && (
                                                                <span className="rounded border border-amber-500/20 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-600 dark:text-amber-400">
                                                                    Custom Price
                                                                </span>
                                                            )}
                                                            {hasCustomName && (
                                                                <span className="rounded border border-blue-500/20 bg-blue-500/10 px-1.5 py-0.5 font-mono text-[10px] text-blue-600 dark:text-blue-400">
                                                                    Custom Name
                                                                </span>
                                                            )}
                                                            {hasCustomThumb && (
                                                                <span className="rounded border border-purple-500/20 bg-purple-500/10 px-1.5 py-0.5 font-mono text-[10px] text-purple-600 dark:text-purple-400">
                                                                    Custom Photo
                                                                </span>
                                                            )}
                                                            {hasCustomDesc && (
                                                                <span className="rounded border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                                                                    Custom Copy
                                                                </span>
                                                            )}
                                                        </>
                                                    ) : (
                                                        <span className="font-mono text-[10px] text-muted-foreground">
                                                            Master Catalog
                                                            Default
                                                        </span>
                                                    )}
                                                </div>
                                            </TableCell>

                                            {/* Stock */}
                                            <TableCell>
                                                <span
                                                    className={`font-mono text-xs font-medium ${item.stock <= 3 ? 'font-bold text-amber-600 dark:text-amber-400' : 'text-foreground'}`}
                                                >
                                                    {item.stock} units
                                                </span>
                                            </TableCell>

                                            {/* Visibility Status */}
                                            <TableCell>
                                                {item.is_published ? (
                                                    <Badge className="border border-emerald-500/20 bg-emerald-500/10 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                                                        Live on Store
                                                    </Badge>
                                                ) : (
                                                    <Badge
                                                        variant="secondary"
                                                        className="font-mono text-[10px] text-muted-foreground"
                                                    >
                                                        Draft / Hidden
                                                    </Badge>
                                                )}
                                            </TableCell>

                                            {/* Actions */}
                                            <TableCell className="text-right">
                                                <div className="flex items-center justify-end gap-1.5">
                                                    <Link
                                                        href={`/merchant/products/${item.id}/edit`}
                                                    >
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-8 gap-1 text-xs"
                                                        >
                                                            <Edit3 className="h-3 w-3" />
                                                            <span>
                                                                Overrides
                                                            </span>
                                                        </Button>
                                                    </Link>

                                                    <a
                                                        href={`/shops/${shop.slug}/products/${item.product.slug}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                                                        >
                                                            <ExternalLink className="h-3.5 w-3.5" />
                                                        </Button>
                                                    </a>

                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() =>
                                                            handleDelete(item)
                                                        }
                                                        disabled={
                                                            deletingId ===
                                                            item.id
                                                        }
                                                        className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                                                    >
                                                        <Trash2 className="h-3.5 w-3.5" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    )}
                </div>

                {/* Pagination */}
                {products.links && products.links.length > 3 && (
                    <div className="mt-8 flex items-center justify-center gap-1">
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
        </MerchantLayout>
    );
}
