"use client";

import { Toaster as SonnerToaster } from "sonner";
import {
    CheckCircle2,
    AlertCircle,
    Info,
    AlertTriangle,
    LoaderCircle,
} from "lucide-react";

const Toaster = () => {
    return (
        <SonnerToaster
            position="top-right"
            dir="rtl"
            theme="dark"
            duration={4000}
            visibleToasts={3}
            closeButton
            richColors={false}
            gap={12}
            toastOptions={{
                classNames: {
                    toast: `
                        !bg-bg-surface
                        !border !border-border-default
                        !rounded-xl
                        !shadow-normal
                        !px-4 !py-5
                        !font-body
                        !text-foreground
                    `,
                    title: `
                        !text-sm
                        !font-semibold
                        !text-foreground
                        !leading-7
                        !mr-2
                    `,
                    description: `
                        !text-xs
                        !leading-6
                        !text-foreground/60
                    `,
                    icon: "!ml-3 !mr-0",
                    closeButton: `
                        !bg-transparent
                        !border-border-default
                        !text-foreground/50
                        hover:!text-foreground
                    `,
                    success: "!border-border-default",
                    error: "!border-border-default",
                    warning: "!border-border-default",
                    info: "!border-border-default",
                    loading: "!border-border-default",
                },
            }}
            icons={{
                success: (
                    <CheckCircle2
                        size={30}
                        className="rounded-full bg-emerald-500/10 p-1.5 text-emerald-500"
                    />
                ),
                error: (
                    <AlertCircle
                        size={30}
                        className="rounded-full bg-red-500/10 p-1.5 text-red-500"
                    />
                ),
                warning: (
                    <AlertTriangle
                        size={30}
                        className="rounded-full bg-amber-500/10 p-1.5 text-amber-500"
                    />
                ),
                info: (
                    <Info
                        size={30}
                        className="rounded-full bg-blue-500/10 p-1.5 text-blue-500"
                    />
                ),
                loading: (
                    <LoaderCircle
                        size={30}
                        className="bg-primary/10 text-primary animate-spin rounded-full p-1.5"
                    />
                ),
            }}
        />
    );
};

export default Toaster;
