import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Boxes, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import MerchantLayout from '@/layouts/merchant-layout';

export default function MerchantCatalogCreate() {
    const { data, setData, post, processing, errors } = useForm<{
        name: string;
        sku: string;
        base_price: string;
        description: string;
        thumbnail_url: string;
        thumbnail_file: File | null;
        initial_stock: string;
    }>({
        name: '',
        sku: '',
        base_price: '',
        description: '',
        thumbnail_url: '',
        thumbnail_file: null,
        initial_stock: '15',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/merchant/catalog', {
            forceFormData: true,
        });
    };

    const handleAutoGenerateSku = () => {
        if (!data.name) return;
        const prefix = data.name
            .substring(0, 3)
            .toUpperCase()
            .replace(/[^A-Z]/g, 'PRD');
        const randomNum = Math.floor(100 + Math.random() * 900);
        setData('sku', `MER-${prefix}-${randomNum}`);
    };

    return (
        <MerchantLayout title="Contribute New Product">
            <Head title="Contribute Product to Shared Catalog" />

            <div className="mx-auto max-w-3xl space-y-6">
                {/* Back button */}
                <div>
                    <Link
                        href="/merchant/catalog"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to Shared Catalog Pool
                    </Link>
                </div>

                {/* Educational Notice Banner */}
                <div className="flex items-start gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 text-xs text-muted-foreground">
                    <Boxes className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
                    <div className="space-y-1">
                        <span className="font-semibold text-foreground">
                            Crowdsourced Shared Catalog Mechanism
                        </span>
                        <p className="leading-relaxed">
                            Creating a product here will automatically list it
                            in your own shop and simultaneously register it in
                            the <strong>Global Shared Catalog</strong>. Other
                            merchants across the platform will be able to adopt
                            and customize it for their storefronts.
                        </p>
                    </div>
                </div>

                {/* Form Card */}
                <div className="rounded-xl border border-border bg-card p-6 shadow-xs sm:p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Product Title */}
                        <div className="space-y-2">
                            <Label
                                htmlFor="name"
                                className="text-xs font-semibold"
                            >
                                Product Title{' '}
                                <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                placeholder="e.g. Hand-Turned Walnut Wood Salad Bowl"
                                className="h-10 text-xs"
                                required
                            />
                            {errors.name && (
                                <p className="text-[11px] text-destructive">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* SKU & Price */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label
                                        htmlFor="sku"
                                        className="text-xs font-semibold"
                                    >
                                        Catalog SKU{' '}
                                        <span className="text-destructive">
                                            *
                                        </span>
                                    </Label>
                                    <button
                                        type="button"
                                        onClick={handleAutoGenerateSku}
                                        className="font-mono text-[10px] text-blue-600 hover:underline"
                                    >
                                        Auto Generate
                                    </button>
                                </div>
                                <Input
                                    id="sku"
                                    value={data.sku}
                                    onChange={(e) =>
                                        setData(
                                            'sku',
                                            e.target.value.toUpperCase(),
                                        )
                                    }
                                    placeholder="e.g. ART-BWL-001"
                                    className="h-10 font-mono text-xs uppercase"
                                    required
                                />
                                {errors.sku && (
                                    <p className="text-[11px] text-destructive">
                                        {errors.sku}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label
                                    htmlFor="base_price"
                                    className="text-xs font-semibold"
                                >
                                    Master Base MSRP ($){' '}
                                    <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="base_price"
                                    type="number"
                                    step="0.01"
                                    min="0.01"
                                    value={data.base_price}
                                    onChange={(e) =>
                                        setData('base_price', e.target.value)
                                    }
                                    placeholder="95.00"
                                    className="h-10 text-xs tabular-nums"
                                    required
                                />
                                {errors.base_price && (
                                    <p className="text-[11px] text-destructive">
                                        {errors.base_price}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                            <Label
                                htmlFor="description"
                                className="text-xs font-semibold"
                            >
                                Detailed Catalog Description{' '}
                                <span className="text-destructive">*</span>
                            </Label>
                            <textarea
                                id="description"
                                rows={4}
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                placeholder="Describe materials, origin, craftsmanship, dimensions, and unique characteristics..."
                                className="w-full rounded-md border border-input bg-background p-3 text-xs placeholder:text-muted-foreground focus:ring-1 focus:ring-ring focus:outline-none"
                                required
                            />
                            {errors.description && (
                                <p className="text-[11px] text-destructive">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        {/* Thumbnail Upload or URL */}
                        <div className="space-y-3">
                            <Label className="text-xs font-semibold">
                                Master Product Photograph
                            </Label>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="space-y-1">
                                    <span className="text-[11px] text-muted-foreground">
                                        Option A: Image URL
                                    </span>
                                    <Input
                                        type="url"
                                        value={data.thumbnail_url}
                                        onChange={(e) =>
                                            setData(
                                                'thumbnail_url',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="https://images.unsplash.com/..."
                                        className="h-10 text-xs"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <span className="text-[11px] text-muted-foreground">
                                        Option B: Upload File (PNG/JPG)
                                    </span>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                setData(
                                                    'thumbnail_file',
                                                    e.target.files?.[0] || null,
                                                )
                                            }
                                            className="h-10 w-full cursor-pointer text-xs file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-2 file:text-xs file:font-semibold file:text-foreground hover:file:bg-muted/80"
                                        />
                                    </div>
                                </div>
                            </div>
                            {errors.thumbnail_url && (
                                <p className="text-[11px] text-destructive">
                                    {errors.thumbnail_url}
                                </p>
                            )}
                        </div>

                        {/* Initial Stock for this shop */}
                        <div className="space-y-2 border-t border-border pt-2">
                            <Label
                                htmlFor="initial_stock"
                                className="text-xs font-semibold"
                            >
                                Initial Inventory Stock for Your Shop
                            </Label>
                            <Input
                                id="initial_stock"
                                type="number"
                                min="0"
                                value={data.initial_stock}
                                onChange={(e) =>
                                    setData('initial_stock', e.target.value)
                                }
                                className="h-10 w-48 text-xs"
                            />
                            <p className="text-[11px] text-muted-foreground">
                                Sets the starting unit count available for
                                purchase in your own storefront.
                            </p>
                        </div>

                        {/* Submit Button */}
                        <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
                            <Link href="/merchant/catalog">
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
                                className="h-10 gap-1.5 bg-zinc-900 px-5 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
                            >
                                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                                {processing
                                    ? 'Publishing...'
                                    : 'Publish to Catalog & My Shop'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </MerchantLayout>
    );
}
