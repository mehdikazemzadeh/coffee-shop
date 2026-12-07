"use client";

import { ReactNode, useEffect, useState } from "react";
import ThemeContext from "@/features/theme/ThemeContext";

const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [theme, setTheme] = useState("light");

    const applyTheme = (value: string) => {
        document.documentElement.classList.toggle("dark", value === "dark");
    };

    const toggleTheme = () => {
        setTheme((prev) => {
            const newTheme = prev === "light" ? "dark" : "light";

            localStorage.setItem("theme", newTheme);
            applyTheme(newTheme);
            return newTheme;
        });
    };

    useEffect(() => {
        const savedTheme =
            localStorage.getItem("theme") ||
            (window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light");

        setTheme(savedTheme);

        applyTheme(savedTheme);

        const handleStorage = (e: StorageEvent) => {
            if (e.key === "theme" && e.newValue) {
                setTheme(e.newValue);
            }
        };
        window.addEventListener("storage", handleStorage);

        return () => window.removeEventListener("storage", handleStorage);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;
