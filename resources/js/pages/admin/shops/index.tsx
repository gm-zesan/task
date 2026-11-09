import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import {
    Search,
    Plus,
    Edit3,
    Trash2,
    ExternalLink,
    CheckCircle2,
    XCircle,
    User,
    X,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import AdminLayout from '@/layouts/admin-layout';
import type { PaginatedData, Shop, User as UserType } from '@/types';

export default function AdminShopsIndex({
    shops,
    availableOwners,
    filters,
}: {
    shops: PaginatedData<Shop>;
    availableOwners: UserType[];
    filters: { search?: string; status?: string };
}) {
    const [search, setSearch] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || '');
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [editingShop, setEditingShop] = useState<Shop | null>(null);

    const createForm = useForm({
        name: '',
        slug: '',
        owner_id: availableOwners[0]?.id || '',
        description: '',
        status: 'active',
        logo_url: '',
        banner_url: '',
    });

    const editForm = useForm({
        name: '',
        slug: '',
        owner_id: '',
        description: '',
        status: 'active',
        logo_url: '',
        banner_url: '',
    });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/admin/shops',
            { search, status: statusFilter },
            { preserveState: true, replace: true },
        );
    };

    const handleCreateSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createForm.post('/admin/shops', {
            onSuccess: () => {
                setIsCreateOpen(false);
                createForm.reset();
            },
        });
    };

    const handleEditOpen = (shop: Shop) => {
        setEditingShop(shop);
        editForm.setData({
            name: shop.name,
            slug: shop.slug,
            owner_id: String(shop.owner_id),
            description: shop.description || '',
            status: shop.status,
            logo_url: shop.logo_url || '',
            banner_url: shop.banner_url || '',
        });
    };

    const handleEditSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingShop) return;
        editForm.put(`/admin/shops/${editingShop.id}`, {
            onSuccess: () => {
                setEditingShop(null);
            },
        });
    };

    const handleDelete = (shop: Shop) => {
        if (
            confirm(
                `Are you sure you want to delete "${shop.name}"? This action cannot be undone.`,
            )
        ) {
            router.delete(`/admin/shops/${shop.id}`, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout
            title="Shop Management (CRUD)"
            action={
                <Button
                    onClick={() => setIsCreateOpen(true)}
                    size="sm"
                    className="gap-1.5 bg-zinc-900 text-xs text-white dark:bg-zinc-100 dark:text-zinc-900"
                >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Create New Shop</span>
                </Button>
            }
        >
            <Head title="Admin — Shop Management" />

            <div className="space-y-6">
                {/* Search & Filter Controls */}
                <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">
                            Total:{' '}
                            <strong className="text-foreground">
                                {shops.total}
                            </strong>{' '}
                            registered shops
                        </span>
                    </div>

                    <form
                        onSubmit={handleSearch}
                        className="flex w-full items-center gap-2 sm:w-auto"
                    >
                        <div className="relative flex-1 sm:w-64">
                            <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search shops..."
                                className="h-9 bg-card pl-8 text-xs"
                            />
                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => {
                                setStatusFilter(e.target.value);
                                router.get(
                                    '/admin/shops',
                                    { search, status: e.target.value },
                                    { preserveState: true, replace: true },
                                );
                            }}
                            className="h-9 rounded-md border border-input bg-card px-3 text-xs font-medium text-foreground"
                        >
                            <option value="">All Statuses</option>
                            <option value="active">Active Only</option>
                            <option value="inactive">Inactive Only</option>
                        </select>
                    </form>
                </div>

                {/* Shops Table */}
                <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[280px]">
                                    Shop Name & URL
                                </TableHead>
                                <TableHead>Assigned Shop Owner</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Listings Count</TableHead>
                                <TableHead>Created</TableHead>
                                <TableHead className="text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {shops.data.map((shop) => (
                                <TableRow key={shop.id}>
                                    <TableCell>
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
                                                <div className="text-xs font-semibold text-foreground">
                                                    {shop.name}
                                                </div>
                                                <span className="block font-mono text-[10px] text-muted-foreground">
                                                    /shops/{shop.slug}
                                                </span>
                                            </div>
                                        </div>
                                    </TableCell>

                                    <TableCell>
                                        <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                                            <User className="h-3.5 w-3.5 text-blue-500" />
                                            <span>
                                                {shop.owner?.name ??
                                                    'Unassigned'}
                                            </span>
                                        </div>
                                        <span className="block font-mono text-[10px] text-muted-foreground">
                                            {shop.owner?.email}
                                        </span>
                                    </TableCell>

                                    <TableCell>
                                        {shop.status === 'active' ? (
                                            <Badge className="gap-1 border border-emerald-500/20 bg-emerald-500/10 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                                                <CheckCircle2 className="h-3 w-3" />
                                                Active
                                            </Badge>
                                        ) : (
                                            <Badge
                                                variant="secondary"
                                                className="gap-1 font-mono text-[10px] text-muted-foreground"
                                            >
                                                <XCircle className="h-3 w-3 text-red-500" />
                                                Inactive
                                            </Badge>
                                        )}
                                    </TableCell>

                                    <TableCell>
                                        <span className="font-mono text-xs font-medium">
                                            {shop.shop_products_count ?? 0}{' '}
                                            products
                                        </span>
                                    </TableCell>

                                    <TableCell>
                                        <span className="font-mono text-[11px] text-muted-foreground">
                                            {new Date(
                                                shop.created_at,
                                            ).toLocaleDateString()}
                                        </span>
                                    </TableCell>

                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-1.5">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() =>
                                                    handleEditOpen(shop)
                                                }
                                                className="h-8 gap-1 text-xs"
                                            >
                                                <Edit3 className="h-3 w-3" />
                                                Edit
                                            </Button>

                                            <a
                                                href={`/shops/${shop.slug}`}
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
                                                    handleDelete(shop)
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
                                    Create New Merchant Shop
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
                                    <Label className="text-xs">Shop Name</Label>
                                    <Input
                                        value={createForm.data.name}
                                        onChange={(e) =>
                                            createForm.setData(
                                                'name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="e.g. Lumina Studio"
                                        className="h-9 text-xs"
                                        required
                                    />
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs">
                                        Assign Shop Owner
                                    </Label>
                                    <select
                                        value={createForm.data.owner_id}
                                        onChange={(e) =>
                                            createForm.setData(
                                                'owner_id',
                                                e.target.value,
                                            )
                                        }
                                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs"
                                        required
                                    >
                                        <option value="">
                                            Select an owner...
                                        </option>
                                        {availableOwners.map((owner) => (
                                            <option
                                                key={owner.id}
                                                value={owner.id}
                                            >
                                                {owner.name} ({owner.email})
                                            </option>
                                        ))}
                                    </select>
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
                                        placeholder="Brief shop description..."
                                        className="w-full rounded-md border border-input bg-background p-2 text-xs"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <Label className="text-xs">
                                            Status
                                        </Label>
                                        <select
                                            value={createForm.data.status}
                                            onChange={(e) =>
                                                createForm.setData(
                                                    'status',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs"
                                        >
                                            <option value="active">
                                                Active
                                            </option>
                                            <option value="inactive">
                                                Inactive
                                            </option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <Label className="text-xs">
                                            Custom URL Slug (Optional)
                                        </Label>
                                        <Input
                                            value={createForm.data.slug}
                                            onChange={(e) =>
                                                createForm.setData(
                                                    'slug',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="lumina-studio"
                                            className="h-9 text-xs"
                                        />
                                    </div>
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
                                            : 'Create Shop'}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Edit Modal */}
                {editingShop && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-lg space-y-4 rounded-xl border border-border bg-card p-6 shadow-xl">
                            <div className="flex items-center justify-between border-b border-border pb-3">
                                <h3 className="text-sm font-bold text-foreground">
                                    Edit Shop — {editingShop.name}
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => setEditingShop(null)}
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
                                    <Label className="text-xs">Shop Name</Label>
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

                                <div className="space-y-1">
                                    <Label className="text-xs">URL Slug</Label>
                                    <Input
                                        value={editForm.data.slug}
                                        onChange={(e) =>
                                            editForm.setData(
                                                'slug',
                                                e.target.value,
                                            )
                                        }
                                        className="h-9 font-mono text-xs"
                                        required
                                    />
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs">
                                        Assigned Owner
                                    </Label>
                                    <select
                                        value={editForm.data.owner_id}
                                        onChange={(e) =>
                                            editForm.setData(
                                                'owner_id',
                                                e.target.value,
                                            )
                                        }
                                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs"
                                        required
                                    >
                                        {availableOwners.map((owner) => (
                                            <option
                                                key={owner.id}
                                                value={owner.id}
                                            >
                                                {owner.name} ({owner.email})
                                            </option>
                                        ))}
                                    </select>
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
                                    />
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs">Status</Label>
                                    <select
                                        value={editForm.data.status}
                                        onChange={(e) =>
                                            editForm.setData(
                                                'status',
                                                e.target.value,
                                            )
                                        }
                                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs"
                                    >
                                        <option value="active">
                                            Active (Visible to Shoppers)
                                        </option>
                                        <option value="inactive">
                                            Inactive (Suspended)
                                        </option>
                                    </select>
                                </div>

                                <div className="flex justify-end gap-2 border-t border-border pt-2">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setEditingShop(null)}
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
                                            : 'Save Changes'}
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
