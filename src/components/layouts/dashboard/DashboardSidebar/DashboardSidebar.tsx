"use client";

import { ReactNode } from "react";

type Props = {
    children: ReactNode;
};

const DashboardSidebar = ({ children }: Props) => {

    return (
        <>
                <button
                    type="button"
                    aria-label="بستن منو"
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />


            <aside
                className={`
                    fixed top-0 bottom-0 right-0 z-50
                    w-65 overflow-y-auto px-7 py-5
                    bg-bg-surface border-border-strong
                    transition-transform duration-300
                    lg:sticky lg:top-5 lg:h-max lg:w-70
                    lg:translate-x-0 lg:rounded-2xl lg:border
                `}
            >
                {children}
            </aside>
        </>
    );
};

export default DashboardSidebar;