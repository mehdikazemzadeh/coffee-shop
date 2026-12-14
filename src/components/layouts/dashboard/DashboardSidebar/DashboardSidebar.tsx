"use client";

import { ReactNode } from "react";

type Props = {
    children: ReactNode;
    isOpen?: boolean;
    openMenu?: () => void;
    closeMenu?: () => void;
};

const DashboardSidebar = ({ children, openMenu, isOpen, closeMenu }: Props) => {
    return (
        <>
            {isOpen && (
                <button
                    type="button"
                    aria-label="بستن منو"
                    onClick={closeMenu}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />
            )}
            <aside
                className={`z bg-bg-surface border-border-strong fixed top-0 right-0 bottom-0 z-50 w-65 overflow-hidden overflow-y-auto px-7 py-5 transition-transform duration-300 lg:sticky lg:top-5 lg:h-max lg:translate-x-0 lg:rounded-2xl lg:border lg:px-4 xl:w-90 xl:px-7 ${isOpen ? "translate-x-0" : "translate-x-full"} `}
            >
                {children}
            </aside>
        </>
    );
};

export default DashboardSidebar;
