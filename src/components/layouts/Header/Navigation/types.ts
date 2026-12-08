import type { LucideIcon } from "lucide-react";

export type NavigationLinksType = {
    id: number;
    label: string;
    icon?: LucideIcon;
    type?: "link" | "mega-menu";
    href: string;
};
