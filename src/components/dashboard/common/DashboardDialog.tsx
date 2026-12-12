"use client";

import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";

type DashboardDialogProps = {
    children: ReactNode;
    className?: string;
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
        <div className="min-h-screen fixed inset-0 z-50 flex-center text-foreground">

            {/* Overlay */}
            <div
                onClick={closeDialog}
                className="absolute inset-0 bg-black/50 dialog-overlay-in"
            />

            {/* Dialog */}
            <div
                role="dialog"
                aria-modal="true"
                className={`relative flex flex-col gap-y-8 z-10 w-full max-w-sm md:max-w-lg max-h-[90vh] custom-scroll overflow-y-auto rounded-2xl border border-border-strong bg-bg-surface p-6 dialog-content-in ${className}`}
            >

                <div className="flex-between">
                    <h3 className="font-semibold select-none">{dialogTitle}</h3>

                    <button type="button" onClick={closeDialog}>

                        <X size={22} />
                    </button>


                </div>

                {children}


            </div>

        </div>
    );
};

export default DashboardDialog;