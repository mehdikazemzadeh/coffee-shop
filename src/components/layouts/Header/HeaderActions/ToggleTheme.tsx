"use client";

import { Moon, Sun } from "lucide-react";
import { useContext } from "react";
import ThemeContext from "@/features/theme/ThemeContext";

const ToggleTheme = () => {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("ToggleTheme must be used within ThemeProvider");
    }

    const { theme, toggleTheme } = context;

    return (
        <button onClick={toggleTheme} className="cursor-pointer outline-none hidden md:block">
            {theme === "dark" ? <Sun size="28" /> : <Moon size="28" />}
        </button>
    );
};

export default ToggleTheme;
