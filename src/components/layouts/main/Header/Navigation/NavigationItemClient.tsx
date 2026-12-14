"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import MegaMenuClient from "./MegaMenuClient";
import useActiveLink from "@/hooks/useActiveLink";
import { NavigationLinksType } from "@/components/layouts/main/Header/Navigation/types";
import MegaMenu from "@/components/layouts/main/Header/Navigation/MegaMenu";
import { ReactNode } from "react";
type Props = {
    item: NavigationLinksType;
    children?: ReactNode;
};
const NavigationItem = ({ item, children }: Props) => {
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

            {children}
        </div>
    );
};

export default NavigationItem;
