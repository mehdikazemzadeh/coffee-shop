"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import MegaMenu from "./MegaMenu";
import useActiveLink from "@/hooks/useActiveLink";
import { NavigationLinksType } from "@/components/layouts/main/Header/Navigation/types";

const NavigationItem = ({ item }: { item: NavigationLinksType }) => {
    const isActive = useActiveLink(item.href);

    return (
        <div className="group relative">
            <Link
                href={item.href}
                className={`group-hover:text-primary flex items-center gap-x-2 transition-colors ${
                    isActive ? "text-primary font-medium" : ""
                }`}
            >
                {item.label}

                {item.type === "mega-menu" && (
                    <ChevronDown
                        size={20}
                        className="transition-transform duration-300 group-hover:rotate-180"
                    />
                )}
            </Link>

            {item.type === "mega-menu" && <MegaMenu />}
        </div>
    );
};

export default NavigationItem;
