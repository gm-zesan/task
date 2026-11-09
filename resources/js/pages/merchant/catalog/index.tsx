import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    Boxes,
    Search,
    Plus,
    Check,
    CheckCircle2,
    PlusCircle,
    User,
    Sparkles,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import MerchantLayout from '@/layouts/merchant-layout';
import type { PaginatedData, Product } from '@/types';

export default function MerchantCatalogIndex({
    catalog,
    filters,
    shop,
}: {
    catalog: PaginatedData<Product>;
    filters: { search?: string; filter?: string };
    shop: { id: number; name: string; slug: string };
}) {
    const [search, setSearch] = useState(filters.search || '');
    const [activeTab, setActiveTab] = useState(filters.filter || 'all');
    const [adoptingId, setAdoptingId] = useState<number | null>(null);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/merchant/catalog',
            { search, filter: activeTab },
            { preserveState: true, replace: true },
        );
    };

    const handleTabChange = (tab: string) => {
        setActiveTab(tab);
        router.get(
            '/merchant/catalog',
            { search, filter: tab },
            { preserveState: true, replace: true },
        );
    };

    const handleAdopt = (productId: number) => {
        setAdoptingId(productId);
        router.post(
            '/merchant/catalog/adopt',
            { product_id: productId },
            {
                preserveScroll: true,
                onFinish: () => setAdoptingId(null),
            },
        );
    };

    return (
        <MerchantLayout
            title="Shared Product Catalog"
            action={
                <Link href="/merchant/catalog/create">
                    <Button
                        size="sm"
                        className="gap-1.5 bg-zinc-900 text-xs text-white dark:bg-zinc-100 dark:text-zinc-900"
                    >
                        <PlusCircle className="h-3.5 w-3.5" />
                        <span>Contribute New Product</span>
                    </Button>
                </Link>
            }
        >
            <Head title="Shared Product Catalog" />

            <div className="space-y-6">
                {/* Information Banner */}
                <div className="flex items-center justify-between gap-4 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-3">
                        <Boxes className="h-5 w-5 shrink-0 text-blue-500" />
                        <div>
                            <span className="font-semibold text-foreground">
                                Global Master Catalog Pool
                            </span>
                            <p className="mt-0.5">
                                These products are contributed by platform
                                admins and registered shop owners. Click{' '}
                                <strong>+ Add to My Shop</strong> to instantly
                                list any item in <strong>{shop.name}</strong>.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Filter and Tab Bar */}
                <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                    {/* Tabs */}
                    <div className="flex w-full items-center rounded-lg border border-border bg-card p-1 sm:w-auto">
                        <button
                            type="button"
                            onClick={() => handleTabChange('all')}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                                activeTab === 'all'
                                    ? 'bg-zinc-900 font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            All Pool Products
                        </button>
                        <button
                            type="button"
                            onClick={() => handleTabChange('available')}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                                activeTab === 'available'
                                    ? 'bg-zinc-900 font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            Available to Add
                        </button>
                        <button
                            type="button"
                            onClick={() => handleTabChange('adopted')}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                                activeTab === 'adopted'
                                    ? 'bg-zinc-900 font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            Listed in My Shop
                        </button>
                    </div>

                    {/* Search Input */}
                    <form
                        onSubmit={handleSearch}
                        className="relative w-full sm:w-72"
                    >
                        <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search catalog by name or SKU..."
                            className="h-9 bg-card pl-8 text-xs"
                        />
                    </form>
                </div>

                {/* Products Grid */}
                {catalog.data.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border bg-card py-20 text-center">
                        <Boxes className="mx-auto mb-3 h-10 w-10 text-muted-foreground/30" />
                        <h3 className="text-sm font-semibold text-foreground">
                            No catalog products found
                        </h3>
                        <p className="mx-auto mt-1 max-w-sm text-xs text-muted-foreground">
                            No products matched your current filter criteria.
                        </p>
                        {search && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    setSearch('');
                                    router.get('/merchant/catalog', {
                                        filter: activeTab,
                                    });
                                }}
                                className="mt-4 text-xs"
                            >
                                Clear Search
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {catalog.data.map((product) => {
                            const isAdopted = product.is_adopted;

                            return (
                                <div
                                    key={product.id}
                                    className={`flex flex-col justify-between overflow-hidden rounded-xl border bg-card transition-all duration-200 ${
                                        isAdopted
                                            ? 'border-emerald-500/30 ring-1 ring-emerald-500/10'
                                            : 'border-border hover:border-foreground/30 hover:shadow-sm'
                                    }`}
                                >
                                    {/* Top Photo & Attribution */}
                                    <div>
                                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                                            <img
                                                src={product.thumbnail_url}
                                                alt={product.name}
                                                className="h-full w-full object-cover"
                                            />

                                            {/* Status Badge */}
                                            <div className="absolute top-3 right-3">
                                                {isAdopted ? (
                                                    <Badge className="gap-1 bg-emerald-600 font-mono text-[10px] text-white shadow-xs">
                                                        <Check className="h-3 w-3" />
                                                        In Your Shop
                                                    </Badge>
                                                ) : (
                                                    <Badge
                                                        variant="secondary"
                                                        className="border border-border bg-background/90 font-mono text-[10px] text-muted-foreground backdrop-blur-md"
                                                    >
                                                        Available
                                                    </Badge>
                                                )}
                                            </div>

                                            {/* Creator Badge */}
                                            <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded border border-border bg-background/90 px-2 py-0.5 font-mono text-[10px] text-muted-foreground backdrop-blur-md">
                                                <User className="h-2.5 w-2.5 text-blue-500" />
                                                <span>
                                                    Added by:{' '}
                                                    {product.creator?.name ??
                                                        'Admin'}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Product Details */}
                                        <div className="space-y-2 p-5">
                                            <div className="flex items-center justify-between">
                                                <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                                                    SKU: {product.sku}
                                                </span>
                                                <span className="text-base font-bold text-foreground tabular-nums">
                                                    $
                                                    {Number(
                                                        product.base_price,
                                                    ).toFixed(2)}{' '}
                                                    <span className="text-[10px] font-normal text-muted-foreground">
                                                        MSRP
                                                    </span>
                                                </span>
                                            </div>

                                            <h3 className="text-sm font-semibold text-foreground">
                                                {product.name}
                                            </h3>

                                            <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                                {product.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Action Footer */}
                                    <div className="p-5 pt-0">
                                        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
                                            {isAdopted ? (
                                                <>
                                                    <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                                        Active in {shop.name}
                                                    </span>
                                                    <Link href="/merchant/products">
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-8 gap-1 text-xs"
                                                        >
                                                            <Sparkles className="h-3 w-3 text-amber-500" />
                                                            Edit Overrides
                                                        </Button>
                                                    </Link>
                                                </>
                                            ) : (
                                                <>
                                                    <span className="font-mono text-[11px] text-muted-foreground">
                                                        Zero-copy adoption
                                                    </span>
                                                    <Button
                                                        size="sm"
                                                        onClick={() =>
                                                            handleAdopt(
                                                                product.id,
                                                            )
                                                        }
                                                        disabled={
                                                            adoptingId ===
                                                            product.id
                                                        }
                                                        className="h-8 gap-1 bg-zinc-900 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
                                                    >
                                                        <Plus className="h-3.5 w-3.5" />
                                                        {adoptingId ===
                                                        product.id
                                                            ? 'Adding...'
                                                            : '+ Add to My Shop'}
                                                    </Button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Pagination */}
                {catalog.links && catalog.links.length > 3 && (
                    <div className="mt-10 flex items-center justify-center gap-1">
                        {catalog.links.map((link, idx) => (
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
