import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import {
    Search,
    Plus,
    Edit3,
    Trash2,
    Store,
    X,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import AdminLayout from '@/layouts/admin-layout';
import type { PaginatedData, User } from '@/types';

export default function AdminOwnersIndex({
    owners,
    filters,
}: {
    owners: PaginatedData<User>;
    filters: { search?: string };
}) {
    const [search, setSearch] = useState(filters.search || '');
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [editingOwner, setEditingOwner] = useState<User | null>(null);

    const createForm = useForm({
        name: '',
        email: '',
        password: '',
    });

    const editForm = useForm({
        name: '',
        email: '',
        password: '',
    });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/admin/owners',
            { search },
            { preserveState: true, replace: true },
        );
    };

    const handleCreateSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createForm.post('/admin/owners', {
            onSuccess: () => {
                setIsCreateOpen(false);
                createForm.reset();
            },
        });
    };

    const handleEditOpen = (owner: User) => {
        setEditingOwner(owner);
        editForm.setData({
            name: owner.name,
            email: owner.email,
            password: '',
        });
    };

    const handleEditSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingOwner) return;
        editForm.put(`/admin/owners/${editingOwner.id}`, {
            onSuccess: () => {
                setEditingOwner(null);
            },
        });
    };

    const handleDelete = (owner: User) => {
        if (
            confirm(
                `Are you sure you want to delete shop owner "${owner.name}"?`,
            )
        ) {
            router.delete(`/admin/owners/${owner.id}`, {
                preserveScroll: true,
            });
        }
    };

    return (
        <AdminLayout
            title="Shop Owner Accounts Management"
            action={
                <Button
                    onClick={() => setIsCreateOpen(true)}
                    size="sm"
                    className="gap-1.5 bg-zinc-900 text-xs text-white dark:bg-zinc-100 dark:text-zinc-900"
                >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Create Shop Owner</span>
                </Button>
            }
        >
            <Head title="Admin — Shop Owners" />

            <div className="space-y-6">
                {/* Search Bar */}
                <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">
                            Total:{' '}
                            <strong className="text-foreground">
                                {owners.total}
                            </strong>{' '}
                            registered shop owners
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
                            placeholder="Filter by name or email..."
                            className="h-9 bg-card pl-8 text-xs"
                        />
                    </form>
                </div>

                {/* Table */}
                <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[260px]">
                                    Shop Owner User
                                </TableHead>
                                <TableHead>Email Address</TableHead>
                                <TableHead>Assigned Shop</TableHead>
                                <TableHead>Provisioned Date</TableHead>
                                <TableHead className="text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {owners.data.map((owner) => (
                                <TableRow key={owner.id}>
                                    <TableCell>
                                        <div className="text-xs font-semibold text-foreground">
                                            {owner.name}
                                        </div>
                                        <span className="block font-mono text-[10px] text-muted-foreground">
                                            ID: #{owner.id}
                                        </span>
                                    </TableCell>

                                    <TableCell>
                                        <span className="font-mono text-xs text-foreground">
                                            {owner.email}
                                        </span>
                                    </TableCell>

                                    <TableCell>
                                        {owner.shop ? (
                                            <div className="flex items-center gap-1.5">
                                                <Store className="h-3.5 w-3.5 text-blue-500" />
                                                <span className="text-xs font-medium text-foreground">
                                                    {owner.shop.name}
                                                </span>
                                            </div>
                                        ) : (
                                            <Badge
                                                variant="secondary"
                                                className="border-amber-500/20 bg-amber-500/10 font-mono text-[10px] text-amber-600"
                                            >
                                                No Shop Bound
                                            </Badge>
                                        )}
                                    </TableCell>

                                    <TableCell>
                                        <span className="font-mono text-[11px] text-muted-foreground">
                                            {new Date(
                                                owner.created_at,
                                            ).toLocaleDateString()}
                                        </span>
                                    </TableCell>

                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-1.5">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() =>
                                                    handleEditOpen(owner)
                                                }
                                                className="h-8 gap-1 text-xs"
                                            >
                                                <Edit3 className="h-3 w-3" />
                                                Edit / Reset
                                            </Button>

                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() =>
                                                    handleDelete(owner)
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
                        <div className="w-full max-w-md space-y-4 rounded-xl border border-border bg-card p-6 shadow-xl">
                            <div className="flex items-center justify-between border-b border-border pb-3">
                                <h3 className="text-sm font-bold text-foreground">
                                    Provision Shop Owner Account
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
                                    <Label className="text-xs">Full Name</Label>
                                    <Input
                                        value={createForm.data.name}
                                        onChange={(e) =>
                                            createForm.setData(
                                                'name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="e.g. Elena Rostova"
                                        className="h-9 text-xs"
                                        required
                                    />
                                    {createForm.errors.name && (
                                        <p className="text-[11px] text-destructive">
                                            {createForm.errors.name}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs">
                                        Email Address
                                    </Label>
                                    <Input
                                        type="email"
                                        value={createForm.data.email}
                                        onChange={(e) =>
                                            createForm.setData(
                                                'email',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="merchant@store.test"
                                        className="h-9 text-xs"
                                        required
                                    />
                                    {createForm.errors.email && (
                                        <p className="text-[11px] text-destructive">
                                            {createForm.errors.email}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs">
                                        Initial Password
                                    </Label>
                                    <Input
                                        type="password"
                                        value={createForm.data.password}
                                        onChange={(e) =>
                                            createForm.setData(
                                                'password',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="••••••••"
                                        className="h-9 text-xs"
                                        required
                                    />
                                    {createForm.errors.password && (
                                        <p className="text-[11px] text-destructive">
                                            {createForm.errors.password}
                                        </p>
                                    )}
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
                                            : 'Create Account'}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Edit Modal */}
                {editingOwner && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-md space-y-4 rounded-xl border border-border bg-card p-6 shadow-xl">
                            <div className="flex items-center justify-between border-b border-border pb-3">
                                <h3 className="text-sm font-bold text-foreground">
                                    Edit Account — {editingOwner.name}
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => setEditingOwner(null)}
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
                                    <Label className="text-xs">Full Name</Label>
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
                                    <Label className="text-xs">
                                        Email Address
                                    </Label>
                                    <Input
                                        type="email"
                                        value={editForm.data.email}
                                        onChange={(e) =>
                                            editForm.setData(
                                                'email',
                                                e.target.value,
                                            )
                                        }
                                        className="h-9 text-xs"
                                        required
                                    />
                                </div>

                                <div className="space-y-1">
                                    <Label className="text-xs">
                                        New Password (leave blank to keep
                                        current)
                                    </Label>
                                    <Input
                                        type="password"
                                        value={editForm.data.password}
                                        onChange={(e) =>
                                            editForm.setData(
                                                'password',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Leave blank to keep unchanged"
                                        className="h-9 text-xs"
                                    />
                                </div>

                                <div className="flex justify-end gap-2 border-t border-border pt-2">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setEditingOwner(null)}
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
                                            : 'Update Account'}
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
