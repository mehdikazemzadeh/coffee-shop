"use client";

import Image from "next/image";
import SearchInput from "@/components/layouts/Header/SearchInput";
import HeaderActions from "@/components/layouts/Header/HeaderActions/HeaderActions";
import Link from "next/link";
import NavigationLinks from "@/components/layouts/Header/Navigation/NavigationLinks";
import { Menu } from "lucide-react";
import { useState } from "react";
import MobileMenu from "@/components/layouts/Header/MobileMenu/MobileMenu";

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

    return (
        <header className="text-text-primary border-b-border-strong h-20 w-full border-b md:h-26 md:border-none">
            <div className="container h-full">
                <div className="grid h-full grid-cols-[1fr_auto_1fr] items-center md:justify-between">
                    <div className="flex items-center justify-start gap-x-6">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="block cursor-pointer md:hidden"
                        >
                            <Menu size={28} />
                        </button>
                        <Link href="/" className="flex items-center gap-x-2">
                            <Image
                                className="hidden md:block"
                                src="/svgs/logo.svg"
                                width={50}
                                height={50}
                                alt="Coffee Logo"
                                priority
                            />

                            <Image
                                className="hidden lg:block"
                                src="/svgs/logo-type.svg"
                                width={138}
                                height={55}
                                alt="Coffee Logo"
                                priority
                            />
                        </Link>
                    </div>
                    <div className="flex justify-center md:ml-18">
                        <SearchInput />
                    </div>
                    <div className="flex items-center justify-end gap-x-4">
                        <HeaderActions />

                        <Image
                            className="shrink-0 md:hidden"
                            src="/svgs/logo.svg"
                            width={40}
                            height={40}
                            alt="Coffee Logo"
                            priority
                        />
                    </div>
                </div>
            </div>
            <NavigationLinks />

            <MobileMenu
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
            />
        </header>
    );
};

export default Header;
