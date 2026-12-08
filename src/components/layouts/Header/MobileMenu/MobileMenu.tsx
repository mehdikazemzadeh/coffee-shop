"use client";

import Image from "next/image";
import { Moon, Sun, X } from "lucide-react";
import MobileMenuLinks from "./MobileMenuLinks";
import { useContext } from "react";
import ThemeContext from "@/features/theme/ThemeContext";

type Props = {
    onClose: () => void;
    isOpen:  boolean;
};

const MobileMenu = ({ onClose, isOpen }: Props) => {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("ToggleTheme must be used within ThemeProvider");
    }

    const { theme, toggleTheme } = context;






    return (
        <>
            {/* Overlay */}

            {isOpen && (
                <div
                    onClick={onClose}
                    className="absolute inset-0 z-50 bg-black/40"
                />
            )}

            {/* Menu */}
            <div
                className={`bg-bg-surface text-foreground absolute z-50 top-0 h-full w-70 p-4 transition-all md:hidden ${isOpen ? "right-0" : "-right-70"}`}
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
                            height={40}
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

                <button onClick={toggleTheme} className="cursor-pointer flex items-center gap-x-2">


                    {
                        theme === "dark" ? <Sun size={22}/> : <Moon size={22}/>
                    }
                    {
                        theme === "dark" ? "تم روشن" : "تم تیره"
                    }



                </button>
            </div>
        </>
    );
};

export default MobileMenu;
