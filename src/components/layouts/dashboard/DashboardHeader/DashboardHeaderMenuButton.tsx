"use client";

import { LayoutGrid } from "lucide-react";

const DashboardHeaderMenuButton = () => {

    return (
        <button
            type="button"
            // onClick={toggleMenu}
            aria-label="باز و بسته کردن منو"
            className="block cursor-pointer lg:hidden"
        >
            <LayoutGrid />
        </button>
    );
};

export default DashboardHeaderMenuButton;