import { ChevronDown, LucideIcon } from "lucide-react";
import { NavigationLinksType } from "@/components/layouts/Header/Navigation/types";
import NavigationItem from "@/components/layouts/Header/Navigation/NavigationItem";



const navigationLinks: NavigationLinksType[] = [
    { id: 1, label: "خانه", href: "/" },
    { id: 2, label: "فروشگاه", icon: ChevronDown, type: "mega-menu", href: "/shop" },
    { id: 3, label: "بلاگ", href: "/blog" },
    { id: 4, label: "درباره ما", href: "/about" },
    { id: 5, label: "تماس با ما", href: "/contact" },
];

const NavigationLinks = () => {


    return (
        <nav className="border-border-strong hidden w-full border-b pb-4 md:block">
            <div className="container flex items-center gap-x-12">
                {navigationLinks.map((item) => (
                    <NavigationItem
                        key={item.id}
                        item={item}
                    />
                ))}
            </div>
        </nav>
    );
};

export default NavigationLinks;
