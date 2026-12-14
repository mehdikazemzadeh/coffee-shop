"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

type ToggleThemeProps = {
    size?: number;
    className?: string;
};

const ToggleTheme = ({ size, className = "" }: ToggleThemeProps) => {
    const [mounted, setMounted] = useState(false);
    const { resolvedTheme, setTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    const isDark = resolvedTheme === "dark";

    return (
        <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="تغییر تم"
            className={`hidden cursor-pointer outline-none md:block ${className}`}
        >
            {!mounted ? (
                <span className="block h-7 w-7" />
            ) : isDark ? (
                <Sun size={size ? size : 28} />
            ) : (
                <Moon size={size ? size : 28} />
            )}
        </button>
    );
};

export default ToggleTheme;
