
"use client";

import React from "react";
import { Loader2 } from "lucide-react";

type ButtonProps = {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
    size?: "sm" | "md" | "lg";
    type?: "button" | "submit" | "reset";
    fullWidth?: boolean;
    disabled?: boolean;
    loading?: boolean;
    className?: string;
    onClick?: () => void;
};

const Button = ({
                    children,
                    variant = "primary",
                    size = "md",
                    type = "button",
                    fullWidth = false,
                    disabled = false,
                    loading = false,
                    className = "",
                    onClick,
                }: ButtonProps) => {
    const baseStyles =
        "inline-flex items-center active:scale-98 justify-center cursor-pointer gap-2 rounded-lg text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

    const variants = {
        primary:
            "bg-primary text-white hover:bg-primary/90 active:bg-primary/80",

        secondary:
            "bg-zinc-800 text-white hover:bg-zinc-900",

        outline:
            "border border-border-default bg-transparent text-foreground hover:bg-bg-surface active:bg-bg-surface/70",

        ghost:
            "bg-transparent text-foreground hover:bg-bg-surface active:bg-bg-surface/70",

        danger:
            "bg-red-500 text-white hover:bg-red-600 active:bg-red-700",
    };

    const sizes = {
        sm: "h-9 px-3 text-xs",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-sm",
    };

    return (
        <button
            type={type}
            disabled={disabled || loading}
            onClick={onClick}
            className={`
                ${baseStyles}
                ${variants[variant]}
                ${sizes[size]}
                ${fullWidth ? "w-full" : ""}
                ${className}
            `}
        >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {children}
        </button>
    );
};

export default Button;
