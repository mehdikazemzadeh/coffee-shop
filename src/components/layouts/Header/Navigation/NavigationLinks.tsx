import Link from "next/link";
import { ChevronDown, LucideIcon } from "lucide-react";
import MegaMenu from "@/components/layouts/Header/Navigation/MegaMenu";


type NavigationLinksType = {
    id: number;
    label: string;
    icon?: LucideIcon;
    type?: "link" | "mega-menu";
    href: string;
};

const navigationLinks: NavigationLinksType[] = [
    { id: 1, label: "خانه", href: "/" },
    { id: 2, label: "فروشگاه", icon: ChevronDown, type: "mega-menu", href: "/shop" },
    { id: 3, label: "بلاگ", href: "/blog" },
    { id: 4, label: "درباره ما", href: "/about" },
    { id: 5, label: "تماس با ما", href: "/contact" },
];

const NavigationLinks = () => {
    return (
        <nav className="border-border-strong w-full border-b pb-4 hidden md:block">
            <div className="container flex items-center  gap-x-12">
                {navigationLinks.map((navigationLink) => {
                    const Icon = navigationLink.icon;

                    return (
                        <div
                            key={navigationLink.id}
                            className={`relative ${
                                navigationLink.type === "mega-menu"
                                    ? "group"
                                    : ""
                            }`}
                        >
                            <Link
                                href={navigationLink.href}
                                className="hover:text-primary flex items-center gap-x-2 transition-colors"
                            >
                                {navigationLink.label}

                                {Icon && (
                                    <Icon
                                        className="transition-transform duration-300 group-hover:rotate-180"
                                        size={22}
                                    />
                                )}
                            </Link>

                            {navigationLink.type === "mega-menu" && (
                                <MegaMenu />
                            )}
                        </div>
                    );
                })}
            </div>
        </nav>
    );
};

export default NavigationLinks;
