"use client";

import { usePathname } from "next/navigation";
import { LayoutGroup, motion } from "motion/react";

import MobileNavigationItem from "@/components/layouts/main/Footer/MobileBottomNavigation/MobileNavigationItem";

type MobileNavigationLink = {
    id: number;
    label: string;
    icon: "home" | "heart" | "shopping-bag" | "user" | "log-in";
    href: string;
};

const mobileNavigationLinks: MobileNavigationLink[] = [
    { id: 1, label: "خانه", icon: "home", href: "/" },
    { id: 2, label: "علاقه‌مندی‌ها", icon: "heart", href: "/wishlist" },
    { id: 3, label: "سبد خرید", icon: "shopping-bag", href: "/cart" },
] as const;

type Props = {
    isLoggedIn: boolean;
};

const MobileBottomNavigation = ({ isLoggedIn }: Props) => {
    const pathname = usePathname();

    const accountLink: MobileNavigationLink = {
        id: 4,
        label: isLoggedIn ? "حساب کاربری" : "ورود",
        icon: isLoggedIn ? "user" : "log-in",
        href: isLoggedIn ? "/account" : "/login",
    };

    const links = [...mobileNavigationLinks, accountLink];

    return (
        <nav className="bg-bg-surface border border-border-default fixed right-0 bottom-2 left-0 z-40 mx-auto flex h-17 w-[90%] max-w-[480px] items-center justify-evenly rounded-full px-1.5 py-4 md:hidden">
            <LayoutGroup id="mobile-navigation">
                {links.map((link) => {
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
