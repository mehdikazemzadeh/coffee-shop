"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const ToggleTheme = () => {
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
            className="hidden cursor-pointer outline-none md:block"
        >
            {!mounted ? (
                <span className="block h-7 w-7" />
            ) : isDark ? (
                <Sun size="28" />
            ) : (
                <Moon size="28" />
            )}
        </button>
    );
};

export default ToggleTheme;
