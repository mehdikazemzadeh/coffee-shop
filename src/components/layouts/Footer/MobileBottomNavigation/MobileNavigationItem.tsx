"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Heart, House, LogIn, ShoppingBag, UserRound } from "lucide-react";

const icons = {
    home: House,
    heart: Heart,
    "shopping-bag": ShoppingBag,
    user: UserRound,
    "log-in": LogIn,
};

type Props = {
    label: string;
    href: string;
    icon: keyof typeof icons;
    isActive: boolean;
};

const MobileNavigationItem = ({ label, href, icon, isActive }: Props) => {
    const Icon = icons[icon];

    return (
        <Link
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`relative flex w-full flex-col items-center gap-y-1.5 rounded-full py-1.5 text-xs ${
                isActive ? "text-primary" : "text-text-secondary"
            }`}
        >
            {isActive && (
                <motion.span
                    layoutId="mobile-nav-indicator"
                    className="bg-primary/10 absolute inset-0 -z-10 rounded-full"
                    transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 28,
                        mass: 0.7,
                    }}
                />
            )}

            <motion.span
                animate={{
                    scale: isActive ? 1.08 : 1,
                    y: isActive ? -1 : 0,
                }}
                transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 20,
                }}
            >
                <Icon size={23} />
            </motion.span>

            {label}
        </Link>
    );
};

export default MobileNavigationItem;
