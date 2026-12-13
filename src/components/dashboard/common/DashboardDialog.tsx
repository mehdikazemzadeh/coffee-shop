"use client";

import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";

type DashboardDialogProps = {
    children: (props: {
        closeDialog: () => void;
    }) => ReactNode; className?: string;
    dialogTitle?: string;
    isOpen: boolean;
    closeDialog: () => void;
};

const DashboardDialog = ({
                             children,
                             className = "",
                             isOpen,
                             closeDialog,
                             dialogTitle = "",
                         }: DashboardDialogProps) => {
    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                closeDialog();
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen, closeDialog]);

    if (!isOpen) return null;

    return (
        <div className="flex-center text-foreground fixed inset-0 z-50 min-h-screen">
            {/* Overlay */}
            <div
                onClick={closeDialog}
                className="dialog-overlay-in absolute inset-0 bg-black/50"
            />

            {/* Dialog */}
            <div
                role="dialog"
                aria-modal="true"
                className={`custom-scroll border-border-strong bg-bg-surface dialog-content-in relative z-10 flex max-h-[90vh] w-full max-w-sm flex-col gap-y-8 overflow-y-auto rounded-2xl border p-6 md:max-w-lg ${className}`}
            >
                <div className="flex-between">
                    <h3 className="font-semibold select-none">{dialogTitle}</h3>

                    <button type="button" onClick={closeDialog}>
                        <X size={22} />
                    </button>
                </div>

                {children({ closeDialog })}
            </div>
        </div>
    );
};

export default DashboardDialog;
