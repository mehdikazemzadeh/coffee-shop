"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import MobileMenu from "@/components/layouts/Header/MobileMenu/MobileMenu";

const MobileMenuWrapper = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="باز کردن منو"
                className="text-foreground block cursor-pointer md:hidden"
            >
                <Menu size={28} />
            </button>

            <MobileMenu
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            />
        </>
    );
};

export default MobileMenuWrapper;