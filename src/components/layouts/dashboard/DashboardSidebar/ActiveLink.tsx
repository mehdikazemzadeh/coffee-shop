"use client";

import React from "react";
import Link from "next/link";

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
    House,
    UserRound,
    Heart,
    MapPin,
    MessageSquare,
    Wallet,
    MessagesSquare, Ticket, Bell,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { NavigationItem } from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebarContent";

type ActiveLinkProps = {
    link: NavigationItem;
    basePath: string;
};
const icons = {
    "layout-dashboard": LayoutDashboard,
    "shopping-bag": ShoppingBag,
    tags: Tags,
    "shopping-cart": ShoppingCart,
    users: Users,
    store: Store,
    "ticket-percent": TicketPercent,
    ticket: Ticket,
    bell: Bell,
    star: Star,
    newspaper: Newspaper,
    settings: Settings,
    house: House,
    "messages-square": MessagesSquare,

    // Account
    "user-round": UserRound,
    heart: Heart,
    "map-pin": MapPin,
    "message-square": MessageSquare,

    // Seller
    wallet: Wallet,
};

const ActiveLink = ({ link, basePath }: ActiveLinkProps) => {
    const pathname = usePathname();

    const isActive =
        pathname === link.href ||
        (link.href !== basePath && pathname.startsWith(`${link.href}/`));

    const Icon = icons[link.icon as keyof typeof icons];
    return (
        <Link
            key={link.id}
            href={link.href}
            className={`hover:text-primary relative flex items-center gap-x-2.5 transition-colors ${isActive && "text-primary"}`}
        >
            {isActive && (
                <span className="bg-primary absolute -right-4 h-full w-0.5 rounded-full" />
            )}

            <Icon size={20} strokeWidth={1.7} />
            <span>{link.title}</span>
        </Link>
    );
};

export default ActiveLink;
