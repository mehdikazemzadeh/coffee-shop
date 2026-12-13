"use client";

import { ReactNode, useState } from "react";
import DashboardSidebar from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebar";
import DashboardHeader from "@/components/layouts/dashboard/DashboardHeader/DashboardHeader";

type Props = {
    children: ReactNode;
    sidebar: ReactNode;
};

const DashboardMenu = ({ children, sidebar }: Props) => {
    const [isOpen, setIsOpen] = useState(false);

    const openMenu = () => setIsOpen(true);
    const closeMenu = () => setIsOpen(false);

    return (
        <>
            <DashboardSidebar
                isOpen={isOpen}
                closeMenu={closeMenu}
            >
                {sidebar}
            </DashboardSidebar>

            <div className="w-full">
                <DashboardHeader openMenu={openMenu} />
                {children}
            </div>
        </>
    );
};

export default DashboardMenu;