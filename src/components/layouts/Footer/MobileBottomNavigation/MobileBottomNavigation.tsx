
"use client";

import { usePathname } from "next/navigation";
import { LayoutGroup, motion } from "motion/react";

import MobileNavigationItem from "@/components/layouts/Footer/MobileBottomNavigation/MobileNavigationItem";

const mobileNavigationLinks = [
    { id: 1, label: "خانه", icon: "home", href: "/" },
    { id: 2, label: "علاقه‌مندی‌ها", icon: "heart", href: "/wishlist" },
    { id: 3, label: "سبد خرید", icon: "shopping-bag", href: "/cart" },
    { id: 4, label: "حساب کاربری", icon: "user", href: "/account" },
] as const;

const MobileBottomNavigation = () => {
    const pathname = usePathname();

    return (
        <nav className="bg-bg-surface shadow-normal fixed right-0 bottom-2 left-0 z-40 mx-auto flex h-17 w-[90%] max-w-[480px] items-center justify-evenly rounded-full px-1.5 py-4 md:hidden">
            <LayoutGroup id="mobile-navigation">
                {mobileNavigationLinks.map((link) => {
                    const isActive =
                        pathname === link.href ||
                        (link.href !== "/" &&
                            pathname.startsWith(`${link.href}/`));

                    return (
                        <MobileNavigationItem
                            key={link.id}
                            {...link}
                            isActive={isActive}
                        />
                    );
                })}
            </LayoutGroup>
        </nav>
    );
};

export default MobileBottomNavigation;
