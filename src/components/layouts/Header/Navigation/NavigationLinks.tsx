import { ChevronDown } from "lucide-react";
import { NavigationLinksType } from "@/components/layouts/Header/Navigation/types";
import NavigationItem from "@/components/layouts/Header/Navigation/NavigationItem";

const navigationLinks: NavigationLinksType[] = [
    { id: 1, label: "خانه", href: "/" },
    {
        id: 2,
        label: "فروشگاه",
        icon: ChevronDown,
        type: "mega-menu",
        href: "/shop",
    },
    { id: 3, label: "بلاگ", href: "/blog" },
    { id: 4, label: "درباره ما", href: "/about" },
    { id: 5, label: "تماس با ما", href: "/contact" },
];

const NavigationLinks = () => {
    return (
        <nav className="hidden md:block md:w-full">
            <div className="flex items-center gap-x-5 lg:gap-x-8">
                {navigationLinks.map((item) => (
                    <NavigationItem key={item.id} item={item} />
                ))}
            </div>
        </nav>
    );
};

export default NavigationLinks;
