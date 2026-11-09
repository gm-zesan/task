import { Head, useForm } from '@inertiajs/react';
import { Store, Save, ExternalLink } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import MerchantLayout from '@/layouts/merchant-layout';
import type { Shop } from '@/types';

export default function MerchantSettingsIndex({ shop }: { shop: Shop }) {
    const { data, setData, put, processing, errors } = useForm<{
        name: string;
        description: string;
        logo_url: string;
        banner_url: string;
        logo_file: File | null;
        banner_file: File | null;
    }>({
        name: shop.name || '',
        description: shop.description || '',
        logo_url: shop.logo_url || '',
        banner_url: shop.banner_url || '',
        logo_file: null,
        banner_file: null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put('/merchant/settings', {
            forceFormData: true,
        });
    };

    return (
        <MerchantLayout
            title="Shop Branding & Settings"
            action={
                <a
                    href={`/shops/${shop.slug}`}
                    target="_blank"
                    rel="noreferrer"
                >
                    <Button
                        variant="outline"
                        size="sm"
                        className="gap-1.5 text-xs"
                    >
                        <Store className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Visit Live Storefront</span>
                        <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                    </Button>
                </a>
            }
        >
            <Head title="Shop Settings" />

            <div className="mx-auto max-w-3xl space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-6 rounded-xl border border-border bg-card p-6 shadow-xs sm:p-8">
                        <div className="border-b border-border pb-4">
                            <h3 className="text-base font-semibold text-foreground">
                                Storefront Profile
                            </h3>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                                Public branding and details displayed to
                                customers browsing your storefront.
                            </p>
                        </div>

                        {/* Shop Name */}
                        <div className="space-y-2">
                            <Label
                                htmlFor="name"
                                className="text-xs font-semibold"
                            >
                                Shop Display Name{' '}
                                <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                className="h-10 text-xs"
                                required
                            />
                            {errors.name && (
                                <p className="text-[11px] text-destructive">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Shop Description */}
                        <div className="space-y-2">
                            <Label
                                htmlFor="description"
                                className="text-xs font-semibold"
                            >
                                Storefront Bio & Aesthetic Description
                            </Label>
                            <textarea
                                id="description"
                                rows={3}
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                placeholder="Describe your shop's curation philosophy, craft heritage, or focus..."
                                className="w-full rounded-md border border-input bg-background p-3 text-xs placeholder:text-muted-foreground focus:ring-1 focus:ring-ring focus:outline-none"
                            />
                            {errors.description && (
                                <p className="text-[11px] text-destructive">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        {/* Logo */}
                        <div className="space-y-3 border-t border-border pt-2">
                            <Label className="text-xs font-semibold">
                                Store Logo Avatar
                            </Label>
                            <div className="flex items-center gap-4">
                                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
                                    {shop.logo_url ? (
                                        <img
                                            src={shop.logo_url}
                                            alt={shop.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-sm font-bold text-white">
                                            {shop.name.charAt(0)}
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 space-y-2">
                                    <Input
                                        type="url"
                                        value={data.logo_url}
                                        onChange={(e) =>
                                            setData('logo_url', e.target.value)
                                        }
                                        placeholder="Paste image URL (https://...)"
                                        className="h-9 text-xs"
                                    />
                                    <div className="text-[11px] text-muted-foreground">
                                        Or upload file:{' '}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                setData(
                                                    'logo_file',
                                                    e.target.files?.[0] || null,
                                                )
                                            }
                                            className="text-xs"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Banner */}
                        <div className="space-y-3 border-t border-border pt-2">
                            <Label className="text-xs font-semibold">
                                Storefront Hero Banner
                            </Label>
                            <div className="space-y-2">
                                {shop.banner_url && (
                                    <div className="h-28 w-full overflow-hidden rounded-lg border border-border bg-muted">
                                        <img
                                            src={shop.banner_url}
                                            alt="Banner Preview"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                )}
                                <Input
                                    type="url"
                                    value={data.banner_url}
                                    onChange={(e) =>
                                        setData('banner_url', e.target.value)
                                    }
                                    placeholder="Paste banner image URL (https://...)"
                                    className="h-9 text-xs"
                                />
                                <div className="text-[11px] text-muted-foreground">
                                    Or upload file:{' '}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) =>
                                            setData(
                                                'banner_file',
                                                e.target.files?.[0] || null,
                                            )
                                        }
                                        className="text-xs"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Button
                            type="submit"
                            disabled={processing}
                            className="h-10 gap-1.5 bg-zinc-900 px-6 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
                        >
                            <Save className="h-3.5 w-3.5" />
                            {processing
                                ? 'Saving Changes...'
                                : 'Save Shop Settings'}
                        </Button>
                    </div>
                </form>
            </div>
        </MerchantLayout>
    );
}
