"use client";

import Image from "next/image";
import { Moon, Sun, X } from "lucide-react";
import MobileMenuLinks from "./MobileMenuLinks";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

type Props = {
    onClose: () => void;
    isOpen: boolean;
};

const MobileMenu = ({ onClose, isOpen }: Props) => {
    // داخل کامپوننت MobileMenu:
    const [mounted, setMounted] = useState(false);
    const { resolvedTheme, setTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    const isDark = resolvedTheme === "dark";
    const toggleTheme = () => setTheme(isDark ? "light" : "dark");

    return (
        <>
            {/* Overlay */}

            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 z-50 bg-black/40 md:hidden"
                />
            )}

            {/* Menu */}
            <div
                className={`bg-bg-surface text-foreground custom-scroll fixed top-0 right-0 z-50 h-dvh w-70 overflow-y-auto overscroll-contain p-4 transition-transform md:hidden ${isOpen ? "translate-x-0" : "pointer-events-none translate-x-full"}`}
            >
                <div className="border-border-subtle mb-5 flex items-center justify-between border-b pb-5">
                    <div className="flex items-center gap-x-3">
                        <Image
                            src="/svgs/logo.svg"
                            width={40}
                            height={40}
                            alt="Coffee Logo"
                            priority
                        />

                        <Image
                            src="/svgs/logo-type.svg"
                            width={90}
                            height={36}
                            alt="Coffee"
                            priority
                        />
                    </div>

                    <button
                        onClick={onClose}
                        className="cursor-pointer"
                        aria-label="بستن منو"
                    >
                        <X size={22} />
                    </button>
                </div>

                <MobileMenuLinks onNavigate={onClose} />

                <button
                    onClick={toggleTheme}
                    className="flex cursor-pointer items-center gap-x-2"
                >
                    {!mounted ? (
                        <span className="inline-block h-6 w-6" />
                    ) : isDark ? (
                        <Sun size={24} />
                    ) : (
                        <Moon size={24} />
                    )}

                    {!mounted ? (
                        <span className="inline-block h-6 w-6" />
                    ) : isDark ? (
                        "تم روشن"
                    ) : (
                        "تم تیره"
                    )}
                </button>
            </div>
        </>
    );
};

export default MobileMenu;
