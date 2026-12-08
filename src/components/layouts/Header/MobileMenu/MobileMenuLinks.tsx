import {  Newspaper, Info, Phone, LucideIcon } from "lucide-react";
import Link from "next/link";
import MobileShopAccordion from "./MobileShopAccordion";

type MobileMenuLink = {
    id: number;
    label: string;
    icon: LucideIcon;
    href: string;
};

const mobileMenuLinks: MobileMenuLink[] = [
    { id: 1, label: "بلاگ", icon: Newspaper, href: "/blog" },
    { id: 2, label: "درباره ما", icon: Info, href: "/about-us" },
    { id: 3, label: "تماس با ما", icon: Phone, href: "/contact-us" },
];

type Props = {
    onNavigate: () => void;
};

const MobileMenuLinks = ({ onNavigate }: Props) => {
    return (
        <nav className="mt-2 flex flex-col gap-y-2 pb-5 mb-5 border-b border-b-border-subtle">
            <MobileShopAccordion onNavigate={onNavigate} />

            {mobileMenuLinks.map((link) => {
                const Icon = link.icon;

                return (
                    <Link
                        key={link.id}
                        href={link.href}
                        onClick={onNavigate}
                        className="flex items-center gap-x-2 px-2.5 py-3"
                    >
                        <Icon size={22} />
                        {link.label}
                    </Link>
                );
            })}
        </nav>
    );
};

export default MobileMenuLinks;
