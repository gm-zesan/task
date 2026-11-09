import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import {
    ArrowLeft,
    RotateCcw,
    Save,
    Store,
    ExternalLink,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import MerchantLayout from '@/layouts/merchant-layout';
import type { ShopProduct } from '@/types';

export default function MerchantProductEdit({
    shopProduct,
    shop,
}: {
    shopProduct: ShopProduct;
    shop: { id: number; name: string; slug: string };
}) {
    const product = shopProduct.product;

    const { data, setData, put, processing, errors } = useForm<{
        custom_price: string;
        custom_name: string;
        custom_description: string;
        custom_thumbnail_url: string;
        custom_thumbnail_file: File | null;
        stock: number;
        is_published: boolean;
        reset_price: boolean;
        reset_name: boolean;
        reset_description: boolean;
        reset_thumbnail: boolean;
    }>({
        custom_price:
            shopProduct.custom_price !== null
                ? String(shopProduct.custom_price)
                : '',
        custom_name: shopProduct.custom_name || '',
        custom_description: shopProduct.custom_description || '',
        custom_thumbnail_url: shopProduct.custom_thumbnail_url || '',
        custom_thumbnail_file: null,
        stock: shopProduct.stock,
        is_published: shopProduct.is_published,
        reset_price: false,
        reset_name: false,
        reset_description: false,
        reset_thumbnail: false,
    });

    const [previewThumb, setPreviewThumb] = useState<string | null>(
        shopProduct.custom_thumbnail_url || product.thumbnail_url,
    );

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/merchant/products/${shopProduct.id}`);
    };

    const handleFileChange = (file: File | null) => {
        setData('custom_thumbnail_file', file);
        if (file) {
            const url = URL.createObjectURL(file);
            setPreviewThumb(url);
            setData('reset_thumbnail', false);
        }
    };

    return (
        <MerchantLayout
            title={`Customize Listing — ${shopProduct.effective_name}`}
            action={
                <a
                    href={`/shops/${shop.slug}/products/${product.slug}`}
                    target="_blank"
                    rel="noreferrer"
                >
                    <Button
                        variant="outline"
                        size="sm"
                        className="gap-1.5 text-xs"
                    >
                        <Store className="h-3.5 w-3.5 text-blue-500" />
                        <span>Preview on Storefront</span>
                        <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                    </Button>
                </a>
            }
        >
            <Head title={`Edit Listing — ${shopProduct.effective_name}`} />

            <div className="mx-auto max-w-4xl space-y-6">
                {/* Back to Products */}
                <div>
                    <Link
                        href="/merchant/products"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to My Shop Inventory
                    </Link>
                </div>

                {/* Master Catalog Reference Card */}
                <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-muted/40 p-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-border bg-background">
                            <img
                                src={product.thumbnail_url}
                                alt={product.name}
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div>
                            <span className="block font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                                Base Master Catalog Reference (SKU:{' '}
                                {product.sku})
                            </span>
                            <span className="text-xs font-semibold text-foreground">
                                {product.name}
                            </span>
                            <span className="ml-2 font-mono text-xs text-muted-foreground">
                                Base MSRP: $
                                {Number(product.base_price).toFixed(2)}
                            </span>
                        </div>
                    </div>

                    <div className="rounded border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                        Non-Destructive Overrides
                    </div>
                </div>

                {/* Override Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-6 rounded-xl border border-border bg-card p-6 shadow-xs sm:p-8">
                        {/* Section Header */}
                        <div className="border-b border-border pb-4">
                            <h3 className="text-base font-semibold text-foreground">
                                Storefront Customization Overrides
                            </h3>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                                Modify how this product appears exclusively in{' '}
                                <strong>{shop.name}</strong>. Leaving fields
                                blank preserves the master catalog defaults.
                            </p>
                        </div>

                        {/* Custom Price */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label
                                    htmlFor="custom_price"
                                    className="text-xs font-semibold"
                                >
                                    Shop Custom Price ($)
                                </Label>
                                {data.custom_price && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setData((prev) => ({
                                                ...prev,
                                                custom_price: '',
                                                reset_price: true,
                                            }));
                                        }}
                                        className="flex items-center gap-1 font-mono text-[11px] text-blue-600 hover:underline"
                                    >
                                        <RotateCcw className="h-2.5 w-2.5" />
                                        Reset to MSRP ($
                                        {Number(product.base_price).toFixed(2)})
                                    </button>
                                )}
                            </div>
                            <Input
                                id="custom_price"
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.custom_price}
                                onChange={(e) => {
                                    setData('custom_price', e.target.value);
                                    setData('reset_price', false);
                                }}
                                placeholder={`Leave blank to use catalog MSRP ($${Number(product.base_price).toFixed(2)})`}
                                className="h-10 text-xs tabular-nums"
                            />
                            {errors.custom_price && (
                                <p className="text-[11px] text-destructive">
                                    {errors.custom_price}
                                </p>
                            )}
                            <p className="text-[11px] text-muted-foreground">
                                Set a markup or discount for your shop without
                                affecting other merchants listing this product.
                            </p>
                        </div>

                        {/* Custom Title */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label
                                    htmlFor="custom_name"
                                    className="text-xs font-semibold"
                                >
                                    Custom Shop Product Title
                                </Label>
                                {data.custom_name && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setData((prev) => ({
                                                ...prev,
                                                custom_name: '',
                                                reset_name: true,
                                            }));
                                        }}
                                        className="flex items-center gap-1 font-mono text-[11px] text-blue-600 hover:underline"
                                    >
                                        <RotateCcw className="h-2.5 w-2.5" />
                                        Reset to "{product.name}"
                                    </button>
                                )}
                            </div>
                            <Input
                                id="custom_name"
                                value={data.custom_name}
                                onChange={(e) => {
                                    setData('custom_name', e.target.value);
                                    setData('reset_name', false);
                                }}
                                placeholder={`Leave blank to use "${product.name}"`}
                                className="h-10 text-xs"
                            />
                            {errors.custom_name && (
                                <p className="text-[11px] text-destructive">
                                    {errors.custom_name}
                                </p>
                            )}
                        </div>

                        {/* Custom Description */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label
                                    htmlFor="custom_description"
                                    className="text-xs font-semibold"
                                >
                                    Custom Marketing Description & Notes
                                </Label>
                                {data.custom_description && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setData((prev) => ({
                                                ...prev,
                                                custom_description: '',
                                                reset_description: true,
                                            }));
                                        }}
                                        className="flex items-center gap-1 font-mono text-[11px] text-blue-600 hover:underline"
                                    >
                                        <RotateCcw className="h-2.5 w-2.5" />
                                        Reset to Catalog Description
                                    </button>
                                )}
                            </div>
                            <textarea
                                id="custom_description"
                                rows={4}
                                value={data.custom_description}
                                onChange={(e) => {
                                    setData(
                                        'custom_description',
                                        e.target.value,
                                    );
                                    setData('reset_description', false);
                                }}
                                placeholder={`Leave blank to use catalog description:\n"${product.description}"`}
                                className="w-full rounded-md border border-input bg-background p-3 text-xs placeholder:text-muted-foreground focus:ring-1 focus:ring-ring focus:outline-none"
                            />
                            {errors.custom_description && (
                                <p className="text-[11px] text-destructive">
                                    {errors.custom_description}
                                </p>
                            )}
                        </div>

                        {/* Custom Thumbnail Photo */}
                        <div className="space-y-3 border-t border-border pt-2">
                            <div className="flex items-center justify-between">
                                <Label className="text-xs font-semibold">
                                    Custom Shop Photograph / Thumbnail
                                </Label>
                                {(data.custom_thumbnail_url ||
                                    data.custom_thumbnail_file ||
                                    shopProduct.custom_thumbnail_url) && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setData((prev) => ({
                                                ...prev,
                                                custom_thumbnail_url: '',
                                                custom_thumbnail_file: null,
                                                reset_thumbnail: true,
                                            }));
                                            setPreviewThumb(
                                                product.thumbnail_url,
                                            );
                                        }}
                                        className="flex items-center gap-1 font-mono text-[11px] text-blue-600 hover:underline"
                                    >
                                        <RotateCcw className="h-2.5 w-2.5" />
                                        Reset to Catalog Master Photo
                                    </button>
                                )}
                            </div>

                            <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                                {/* Preview */}
                                <div className="sm:col-span-3">
                                    <div className="relative aspect-square w-24 overflow-hidden rounded-lg border border-border bg-muted shadow-xs">
                                        <img
                                            src={
                                                previewThumb ||
                                                product.thumbnail_url
                                            }
                                            alt="Preview"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                    <span className="mt-1 block font-mono text-[10px] text-muted-foreground">
                                        Live Preview
                                    </span>
                                </div>

                                <div className="space-y-3 sm:col-span-9">
                                    <div>
                                        <span className="mb-1 block text-[11px] text-muted-foreground">
                                            Upload Custom Photo:
                                        </span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                handleFileChange(
                                                    e.target.files?.[0] || null,
                                                )
                                            }
                                            className="h-9 w-full cursor-pointer text-xs file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-foreground hover:file:bg-muted/80"
                                        />
                                    </div>

                                    <div>
                                        <span className="mb-1 block text-[11px] text-muted-foreground">
                                            Or paste custom image URL:
                                        </span>
                                        <Input
                                            type="url"
                                            value={data.custom_thumbnail_url}
                                            onChange={(e) => {
                                                setData(
                                                    'custom_thumbnail_url',
                                                    e.target.value,
                                                );
                                                setData(
                                                    'reset_thumbnail',
                                                    false,
                                                );
                                                if (e.target.value)
                                                    setPreviewThumb(
                                                        e.target.value,
                                                    );
                                            }}
                                            placeholder="https://images.unsplash.com/..."
                                            className="h-9 text-xs"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Stock & Visibility Controls */}
                        <div className="grid grid-cols-1 gap-6 border-t border-border pt-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label
                                    htmlFor="stock"
                                    className="text-xs font-semibold"
                                >
                                    Available Stock (Units)
                                </Label>
                                <Input
                                    id="stock"
                                    type="number"
                                    min="0"
                                    value={data.stock}
                                    onChange={(e) =>
                                        setData(
                                            'stock',
                                            parseInt(e.target.value) || 0,
                                        )
                                    }
                                    className="h-10 w-36 text-xs tabular-nums"
                                    required
                                />
                                {errors.stock && (
                                    <p className="text-[11px] text-destructive">
                                        {errors.stock}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label className="text-xs font-semibold">
                                    Customer Storefront Visibility
                                </Label>
                                <div className="flex items-center gap-2 pt-2">
                                    <Checkbox
                                        id="is_published"
                                        checked={data.is_published}
                                        onCheckedChange={(checked) =>
                                            setData(
                                                'is_published',
                                                Boolean(checked),
                                            )
                                        }
                                    />
                                    <label
                                        htmlFor="is_published"
                                        className="cursor-pointer text-xs leading-none font-medium text-foreground"
                                    >
                                        Published (Visible on {shop.name}{' '}
                                        Storefront)
                                    </label>
                                </div>
                                <p className="text-[11px] text-muted-foreground">
                                    Unchecking this hides the product from
                                    customer views while keeping it saved in
                                    your inventory.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Submit Bar */}
                    <div className="flex items-center justify-end gap-3">
                        <Link href="/merchant/products">
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="text-xs"
                            >
                                Cancel
                            </Button>
                        </Link>

                        <Button
                            type="submit"
                            size="sm"
                            disabled={processing}
                            className="h-10 gap-1.5 bg-zinc-900 px-6 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
                        >
                            <Save className="h-3.5 w-3.5" />
                            {processing
                                ? 'Saving Overrides...'
                                : 'Save Shop Overrides'}
                        </Button>
                    </div>
                </form>
            </div>
        </MerchantLayout>
    );
}
