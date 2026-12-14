"use client";

import { LayoutGrid } from "lucide-react";

type DashboardHeaderMenuButtonProps = {
    openMenu?: () => void;
};

const DashboardHeaderMenuButton = ({
    openMenu,
}: DashboardHeaderMenuButtonProps) => {
    return (
        <button
            type="button"
            onClick={openMenu}
            aria-label="باز و بسته کردن منو"
            className="block cursor-pointer lg:hidden"
        >
            <LayoutGrid />
        </button>
    );
};

export default DashboardHeaderMenuButton;
