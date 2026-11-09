import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import {
    Boxes,
    Search,
    Plus,
    Edit3,
    Trash2,
    CheckCircle2,
    XCircle,
    User,
    X,
    Sparkles,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import AdminLayout from '@/layouts/admin-layout';
import type { PaginatedData, Product } from '@/types';

export default function AdminProductsIndex({
    products,
    filters,
}: {
    products: PaginatedData<Product>;
    filters: { search?: string };
}) {
    const [search, setSearch] = useState(filters.search || '');
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    const createForm = useForm({
        name: '',
        sku: '',
        base_price: '',
        description: '',
        thumbnail_url: '',
        is_active: true,
    });

    const editForm = useForm({
        name: '',
        sku: '',
        base_price: '',
        description: '',
        thumbnail_url: '',
        is_active: true,
    });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/admin/products',
            { search },
            { preserveState: true, replace: true },
        );
    };

    const handleCreateSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createForm.post('/admin/products', {
            onSuccess: () => {
                setIsCreateOpen(false);
                createForm.reset();
            },
        });
    };

    const handleEditOpen = (product: Product) => {
        setEditingProduct(product);
        editForm.setData({
            name: product.name,
            sku: product.sku,
            base_price: String(product.base_price),
            description: product.description,
            thumbnail_url: product.thumbnail_url,
            is_active: product.is_active,
        });
    };

    const handleEditSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingProduct) return;
        editForm.put(`/admin/products/${editingProduct.id}`, {
            onSuccess: () => {
                setEditingProduct(null);
            },
        });
    };

    const handleDelete = (product: Product) => {
        const adoptions = product.shop_products_count ?? 0;
        if (adoptions > 0) {
            alert(
                `Cannot delete product "${product.name}". It is currently adopted by ${adoptions} shop(s). Deactivate it instead.`,
            );
            return;
        }

        if (
            confirm(
                `Are you sure you want to delete "${product.name}" from the global catalog?`,
            )
        ) {
            router.delete(`/admin/products/${product.id}`, {
                preserveScroll: true,
            });
        }
    };

    return (
        <AdminLayout
            title="Master Product Catalog (CRUD)"
            action={
                <Button
                    onClick={() => setIsCreateOpen(true)}
                    size="sm"
                    className="gap-1.5 bg-zinc-900 text-xs text-white dark:bg-zinc-100 dark:text-zinc-900"
                >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Master Product</span>
                </Button>
            }
        >
            <Head title="Admin — Master Catalog" />

            <div className="space-y-6">
                {/* Search Bar */}
                <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">
                            Total:{' '}
                            <strong className="text-foreground">
                                {products.total}
                            </strong>{' '}
                            products in universal shared pool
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
                            placeholder="Filter by title, SKU, or copy..."
                            className="h-9 bg-card pl-8 text-xs"
                        />
                    </form>
                </div>

                {/* Table */}
                <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[320px]">
                                    Master Product
                                </TableHead>
                                <TableHead>Base MSRP</TableHead>
                                <TableHead>Contributed By</TableHead>
                                <TableHead>Shop Adoptions</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.data.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                                                <img
                                                    src={product.thumbnail_url}
                                                    alt={product.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                            <div className="space-y-0.5">
                                                <div className="line-clamp-1 text-xs font-semibold text-foreground">
                                                    {product.name}
                                                </div>
                                                <span className="block font-mono text-[10px] text-muted-foreground">
                                                    SKU: {product.sku}
                                                </span>
                                            </div>
                                        </div>
                                    </TableCell>

                                    <TableCell>
                                        <span className="text-xs font-bold text-foreground tabular-nums">
                                            $
                                            {Number(product.base_price).toFixed(
                                                2,
                                            )}
                                        </span>
                                    </TableCell>

                                    <TableCell>
                                        <div className="flex items-center gap-1.5 text-xs text-foreground">
                                            <User className="h-3.5 w-3.5 text-blue-500" />
                                            <span>
                                                {product.creator?.name ??
                                                    'Admin'}
                                            </span>
                                        </div>
                                        <span className="block font-mono text-[10px] text-muted-foreground">
                                            Role:{' '}
                                            {product.creator?.role ?? 'admin'}
                                        </span>
                                    </TableCell>

                                    <TableCell>
                                        <span className="font-mono text-xs font-medium">
                                            Listed in{' '}
                                            {product.shop_products_count ?? 0}{' '}
                                            shop(s)
                                        </span>
                                    </TableCell>

                                    <TableCell>
                                        {product.is_active ? (
                                            <Badge className="border border-emerald-500/20 bg-emerald-500/10 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                                                Active Pool
                                            </Badge>
                                        ) : (
                                            <Badge
                                                variant="secondary"
                                                className="font-mono text-[10px] text-muted-foreground"
                                            >
                                                Disabled
                                            </Badge>
                                        )}
                                    </TableCell>

                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-1.5">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() =>
                                                    handleEditOpen(product)
                                                }
                                                className="h-8 gap-1 text-xs"
                                            >
                                                <Edit3 className="h-3 w-3" />
                                                Edit
                                            </Button>

                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() =>
                                                    handleDelete(product)
                                                }
                                                className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                {/* Create Modal */}
                {isCreateOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-lg space-y-4 rounded-xl border border-border bg-card p-6 shadow-xl">
                            <div className="flex items-center justify-between border-b border-border pb-3">
                                <h3 className="text-sm font-bold text-foreground">
                                    Add New Master Product
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => setIsCreateOpen(false)}
                                    className="text-muted-foreground hover:text-foreground"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>

                            <form
                                onSubmit={handleCreateSubmit}
                                className="space-y-4"
                            >
                                <div className="space-y-1">
                                    <Label className="text-xs">
                                        Product Title
                                    </Label>
                                    <Input
                                        value={createForm.data.name}
                                        onChange={(e) =>
                                            createForm.setData(
                                                'name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="e.g. Sculptural Teak Wood Stool"
                                        className="h-9 text-xs"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <Label className="text-xs">
                                            SKU Identifier
                                        </Label>
                                        <Input
                                            value={createForm.data.sku}
                                            onChange={(e) =>
                                                createForm.setData(
                                                    'sku',
                                                    e.target.value.toUpperCase(),
                                                )
                                            }
                                            placeholder="CAT-FUR-005"
                                            className="h-9 font-mono text-xs uppercase"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <Label className="text-xs">
                                            Base MSRP ($)
                                        </Label>
                                        <Input
                                            type="number"
                                            step="0.01"
                                            min="0.01"
                                            value={createForm.data.base_price}
                                            onChange={(e) =>
                                                createForm.setData(
                                                    'base_price',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="120.00"
                                            className="h-9 text-xs tabular-nums"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs">
                                        Description
                                    </Label>
                                    <textarea
                                        rows={3}
                                        value={createForm.data.description}
                                        onChange={(e) =>
                                            createForm.setData(
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Product description..."
                                        className="w-full rounded-md border border-input bg-background p-2 text-xs"
                                        required
                                    />
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs">
                                        Master Thumbnail URL
                                    </Label>
                                    <Input
                                        type="url"
                                        value={createForm.data.thumbnail_url}
                                        onChange={(e) =>
                                            createForm.setData(
                                                'thumbnail_url',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="https://images.unsplash.com/..."
                                        className="h-9 text-xs"
                                    />
                                </div>

                                <div className="flex justify-end gap-2 border-t border-border pt-2">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setIsCreateOpen(false)}
                                        className="text-xs"
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        size="sm"
                                        disabled={createForm.processing}
                                        className="bg-zinc-900 text-xs text-white dark:bg-zinc-100 dark:text-zinc-900"
                                    >
                                        {createForm.processing
                                            ? 'Creating...'
                                            : 'Add to Catalog'}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Edit Modal */}
                {editingProduct && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-lg space-y-4 rounded-xl border border-border bg-card p-6 shadow-xl">
                            <div className="flex items-center justify-between border-b border-border pb-3">
                                <h3 className="text-sm font-bold text-foreground">
                                    Edit Master Product — {editingProduct.name}
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => setEditingProduct(null)}
                                    className="text-muted-foreground hover:text-foreground"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>

                            <form
                                onSubmit={handleEditSubmit}
                                className="space-y-4"
                            >
                                <div className="space-y-1">
                                    <Label className="text-xs">
                                        Product Title
                                    </Label>
                                    <Input
                                        value={editForm.data.name}
                                        onChange={(e) =>
                                            editForm.setData(
                                                'name',
                                                e.target.value,
                                            )
                                        }
                                        className="h-9 text-xs"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <Label className="text-xs">SKU</Label>
                                        <Input
                                            value={editForm.data.sku}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'sku',
                                                    e.target.value.toUpperCase(),
                                                )
                                            }
                                            className="h-9 font-mono text-xs"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <Label className="text-xs">
                                            Base MSRP ($)
                                        </Label>
                                        <Input
                                            type="number"
                                            step="0.01"
                                            min="0.01"
                                            value={editForm.data.base_price}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'base_price',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-9 text-xs tabular-nums"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs">
                                        Description
                                    </Label>
                                    <textarea
                                        rows={3}
                                        value={editForm.data.description}
                                        onChange={(e) =>
                                            editForm.setData(
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-md border border-input bg-background p-2 text-xs"
                                        required
                                    />
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs">
                                        Thumbnail URL
                                    </Label>
                                    <Input
                                        type="url"
                                        value={editForm.data.thumbnail_url}
                                        onChange={(e) =>
                                            editForm.setData(
                                                'thumbnail_url',
                                                e.target.value,
                                            )
                                        }
                                        className="h-9 text-xs"
                                    />
                                </div>

                                <div className="flex items-center gap-2 pt-2">
                                    <Checkbox
                                        id="edit_is_active"
                                        checked={editForm.data.is_active}
                                        onCheckedChange={(checked) =>
                                            editForm.setData(
                                                'is_active',
                                                Boolean(checked),
                                            )
                                        }
                                    />
                                    <label
                                        htmlFor="edit_is_active"
                                        className="cursor-pointer text-xs font-medium"
                                    >
                                        Active in Global Shared Catalog
                                    </label>
                                </div>

                                <div className="flex justify-end gap-2 border-t border-border pt-2">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setEditingProduct(null)}
                                        className="text-xs"
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        size="sm"
                                        disabled={editForm.processing}
                                        className="bg-zinc-900 text-xs text-white dark:bg-zinc-100 dark:text-zinc-900"
                                    >
                                        {editForm.processing
                                            ? 'Saving...'
                                            : 'Save Product'}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
