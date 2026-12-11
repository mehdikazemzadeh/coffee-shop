"use client"

import React from "react";
import Link from "next/link";
import { NavigationItem } from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebar";
type ActiveLinkProps = {
    link: NavigationItem;
    basePath: string;
};


import {
    LayoutDashboard,
    ShoppingBag,
    Tags,
    ShoppingCart,
    Users,
    Store,
    TicketPercent,
    Star,
    Newspaper,
    Settings,
    House, UserRound, Heart, MapPin, MessageSquare, Wallet,
} from "lucide-react";
import { usePathname } from "next/navigation";


const icons = {
    "layout-dashboard": LayoutDashboard,
    "shopping-bag": ShoppingBag,
    tags: Tags,
    "shopping-cart": ShoppingCart,
    users: Users,
    store: Store,
    "ticket-percent": TicketPercent,
    star: Star,
    newspaper: Newspaper,
    settings: Settings,
    house: House,

    // Account
    "user-round": UserRound,
    heart: Heart,
    "map-pin": MapPin,
    "message-square": MessageSquare,

    // Seller
    wallet: Wallet,
};

const ActiveLink = ({link, basePath}: ActiveLinkProps) => {

    const pathname = usePathname()

    const isActive =
        pathname === link.href ||
        (link.href !== basePath && pathname.startsWith(`${link.href}/`));

    const Icon = icons[link.icon as keyof typeof icons];
    return (
        <Link
            key={link.id}
            href={link.href}
            className={`relative flex items-center gap-x-2.5 hover:text-primary transition-colors  ${isActive && "text-primary"}`}
        >
            {

                isActive && (
                    <span className="absolute -right-4 w-0.5 h-full rounded-full bg-primary"/>

                )
            }

            <Icon size={20} strokeWidth={1.7} />
            <span>{link.title}</span>
        </Link>
    );
};

export default ActiveLink;