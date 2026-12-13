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
            {
                isOpen && (
                    <button
                        type="button"
                        aria-label="بستن منو"
                        onClick={closeMenu}
                        className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    />

                )
            }
            <aside
                className={`z   
                    fixed top-0 bottom-0 right-0 z-50
                    w-65 overflow-y-auto px-7 lg:px-4 xl:px-7 py-5
                    bg-bg-surface border-border-strong
                    transition-transform duration-300
                    lg:sticky lg:top-5 lg:h-max xl:w-90 overflow-hidden
                    lg:translate-x-0 lg:rounded-2xl lg:border ${isOpen ? "translate-x-0": "translate-x-full"}
                `}
            >
                {children}
            </aside>


        </>
    );
};

export default DashboardSidebar;