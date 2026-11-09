import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import React from 'react';
import { home } from '@/routes';

export default function AuthLayout({
    title = '',
    description = '',
    children,
}: {
    title?: string;
    description?: string;
    children: React.ReactNode;
}) {
    // Extract metadata from page component if defined on child (e.g. Login.layout = { title, description })
    const pageComponent = (children as any)?.type;
    const pageMeta =
        typeof pageComponent?.layout === 'object' ? pageComponent.layout : {};
    const resolvedTitle = title || pageMeta?.title;
    const resolvedDescription = description || pageMeta?.description;

    return (
        <div className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-slate-100 p-4 text-zinc-900 sm:p-6 lg:p-8">
            {/* Fullscreen Background Image with Ken Burns Zoom & Subtle Ambient Warm/Cool Glow */}
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
                <img
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=2400&auto=format&fit=crop&q=90"
                    alt="Architectural Minimalist Background"
                    className="h-full w-full object-cover object-center opacity-45 animate-hero-zoom"
                />

                {/* Ambient Soft Glow Mesh Spheres for Light Mode */}
                <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl animate-hero-glow" />
                <div
                    className="absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-indigo-200/40 blur-3xl animate-hero-glow"
                    style={{ animationDelay: '4s' }}
                />

                {/* Light gradient overlays for bright, clean atmosphere & high contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-100/90 via-slate-50/50 to-white/70" />
                <div className="absolute inset-0 bg-radial-[at_center] from-white/40 via-slate-100/30 to-slate-200/50" />
            </div>


            {/* Centered Glassmorphic Card (Opacity 0.7 with Frosted Glass Effect) */}
            <div className="relative z-10 w-full max-w-md my-8">
                <div className="relative rounded-2xl border border-white/80 bg-white/70 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.06)] backdrop-blur-2xl ring-1 ring-zinc-950/5 sm:p-8">
                    {/* Website Logo Header Inside the Card */}
                    <div className="mb-6 flex flex-col items-center text-center">
                        <Link
                            href={home()}
                            className="group mb-4 flex flex-col items-center gap-2"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-950 text-lg font-black tracking-widest text-white shadow-sm transition-transform group-hover:scale-105">
                                K
                            </div>
                        </Link>

                        {resolvedTitle && (
                            <h1 className="text-xl font-bold tracking-tight text-zinc-900">
                                {resolvedTitle}
                            </h1>
                        )}
                        {resolvedDescription && (
                            <p className="mt-1 text-xs text-zinc-500">
                                {resolvedDescription}
                            </p>
                        )}
                    </div>

                    {/* Form Inside the Card */}
                    {children}
                </div>
            </div>
        </div>
    );
}
