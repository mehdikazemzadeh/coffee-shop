"use client";

import Image from "next/image";
import SearchButton from "@/components/layouts/Header/SearchButton";
import HeaderActions from "@/components/layouts/Header/HeaderActions/HeaderActions";
import Link from "next/link";
import NavigationLinks from "@/components/layouts/Header/Navigation/NavigationLinks";
import { Menu } from "lucide-react";
import { useState } from "react";
import MobileMenu from "@/components/layouts/Header/MobileMenu/MobileMenu";

export type HeaderProps = {
    main?: boolean;
};

const Header = ({ main }: HeaderProps) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

    return (
        <>
            <header
                className={`${main ? "right-0 left-0 z-50 md:backdrop-blur-lg text-gray-100 md:fixed md:mt-8 md:w-[80%] md:rounded-3xl md:bg-black/50 md:border-none" : "text-foreground"} border-b-border-strong border-b w-full relative mx-auto flex h-20 items-center justify-between px-6 sm:px-9 md:h-24 md:px-5  lg:px-10`}
            >
                <div className={`mx-auto w-full ${main ? "" : "md:w-[80%]"}`}>
                    <div className="md:flex-between flex items-center">
                        <div className="flex items-center gap-x-8">
                            <Link href="/">
                                <Image
                                    className="hidden md:block"
                                    src="/svgs/logo.svg"
                                    width={60}
                                    height={60}
                                    alt="Coffee Logo"
                                    priority
                                />
                            </Link>

                            <NavigationLinks />
                        </div>

                        <div className="flex-between text-foreground w-full md:hidden md:w-auto">
                            <button
                                onClick={() => setIsMobileMenuOpen(true)}
                                className="text-foreground block cursor-pointer md:hidden"
                            >
                                <Menu size={28} />
                            </button>
                            <Link href="/">

                                <Image
                                    className="shrink-0 md:hidden"
                                    src="/svgs/logo-type.svg"
                                    width={100}
                                    height={40}
                                    alt="Coffee Logo"
                                    priority
                                />
                            </Link>

                            <SearchButton />
                        </div>

                        <div className="hidden items-center justify-end gap-x-4 md:flex">
                            <HeaderActions main={main}/>
                        </div>
                    </div>
                </div>
            </header>
            <MobileMenu
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
            />
        </>
    );
};

export default Header;
