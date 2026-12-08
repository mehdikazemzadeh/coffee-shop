"use client";

import Link from "next/link";
import { Heart, House, ShoppingBag, UserRound } from "lucide-react";

import useActiveLink from "@/hooks/useActiveLink";

const icons = {
    home: House,
    heart: Heart,
    "shopping-bag": ShoppingBag,
    user: UserRound,
};

type Props = {
    label: string;
    href: string;
    icon: keyof typeof icons;
};

const MobileNavigationItem = ({ label, href, icon }: Props) => {
    const isActive = useActiveLink(href);
    const Icon = icons[icon];

    return (
        <Link
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`flex flex-col items-center gap-y-1.5 text-xs transition-colors py-1.5 rounded-full w-full ${
                isActive ? "text-primary bg-primary/10 " : "text-text-secondary"
            }`}
        >
            <Icon size={23} />
            {label}
        </Link>
    );
};

export default MobileNavigationItem;
