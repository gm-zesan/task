import { Head, Link } from '@inertiajs/react';
import { Store, ShieldAlert, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NoShop() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/20 p-4">
            <Head title="Shop Onboarding Required" />

            <div className="w-full max-w-md space-y-6 rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Store className="h-7 w-7" />
                </div>

                <div className="space-y-2">
                    <h1 className="text-xl font-bold tracking-tight text-foreground">
                        No Shop Bound Yet
                    </h1>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                        Your account is provisioned as a{' '}
                        <strong>Shop Owner</strong>, but an Administrator has
                        not yet assigned a shop to your profile. Please contact
                        your platform administrator to link your store.
                    </p>
                </div>

                <div className="flex items-center gap-2.5 rounded-lg border border-border bg-muted/50 p-3.5 text-left text-xs text-muted-foreground">
                    <ShieldAlert className="h-4 w-4 shrink-0 text-amber-500" />
                    <span>
                        Administrator can bind a shop to your account in the
                        Admin Panel under <strong>Shops Management</strong>.
                    </span>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                    <Link href="/shops">
                        <Button
                            variant="outline"
                            size="sm"
                            className="w-full text-xs"
                        >
                            View Public Storefronts
                        </Button>
                    </Link>
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="w-full"
                    >
                        <Button
                            variant="ghost"
                            size="sm"
                            className="w-full gap-1.5 text-xs text-destructive hover:bg-destructive/10"
                        >
                            <LogOut className="h-3.5 w-3.5" />
                            Sign Out
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
