"use client";

import { usePathname } from "next/navigation";

const useActiveLink = (href: string) => {
    const pathname = usePathname();


        return href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);

};

export default useActiveLink;
