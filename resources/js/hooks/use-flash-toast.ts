import { router } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import type { FlashToast } from '@/types/ui';

export function useFlashToast(): void {
    useEffect(() => {
        let unregisterSuccess: (() => void) | undefined;
        let unregisterFlash: (() => void) | undefined;

        try {
            // Listen to Inertia router success events to display flash messages
            unregisterSuccess = router.on('success', (event) => {
                const pageProps = (event as any).detail?.page?.props;
                const flash = pageProps?.flash;

                if (flash?.success) {
                    toast.success(flash.success);
                }
                if (flash?.error) {
                    toast.error(flash.error);
                }
            });

            // Listen to custom flash events
            unregisterFlash = router.on('flash', (event) => {
                const flashDetail = (event as CustomEvent).detail?.flash;
                const data = flashDetail?.toast as FlashToast | undefined;

                if (data?.type && data?.message) {
                    toast[data.type](data.message);
                }
            });
        } catch {
            // Graceful fallback if router events are not yet ready
        }

        return () => {
            unregisterSuccess?.();
            unregisterFlash?.();
        };
    }, []);
}
