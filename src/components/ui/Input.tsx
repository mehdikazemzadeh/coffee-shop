
"use client";

import React, { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

type InputType = {
    label?: string;
    value: string | number;
    name: string;
    placeHolder?: string;
    type?: React.HTMLInputTypeAttribute;
    onChange?: (value: string) => void;
    fullWidth?: boolean;
    textarea?: boolean;
    error?: string;
    icon?: React.ReactNode;
};

const Input = ({
                   label,
                   value,
                   name,
                   placeHolder,
                   type = "text",
                   onChange,
                   fullWidth = false,
                   textarea = false,
                   error,
                   icon,
               }: InputType) => {
    const uniqueID = useId();
    const [showPassword, setShowPassword] = useState(false);

    const hasError = Boolean(error);
    const isPassword = type === "password" && !textarea;

    const inputType =
        isPassword && showPassword ? "text" : type;

    const wrapperClassName = `
        min-w-0 w-full space-y-3
        ${fullWidth ? "col-span-full" : ""}
    `;

    const inputClassName = `
        w-full min-w-0 rounded-lg border
        bg-bg-surface text-foreground
        text-sm font-medium caret-primary
        placeholder:text-xs placeholder:text-foreground/40
        outline-none transition-colors
        disabled:cursor-not-allowed disabled:opacity-50
        ${
        hasError
            ? "border-red-500/70 focus:border-red-500 :"
            : "border-border-strong focus:border-primary "
    }
    `;

    const placeholder =
        placeHolder ?? "لطفاً این فیلد را تکمیل بفرمایید.";

    return (
        <div className={wrapperClassName}>
            <label
                className="block text-xs font-medium text-foreground/80"
                htmlFor={uniqueID}
            >
                {label}
            </label>

            {textarea ? (
                <textarea
                    value={value}
                    onChange={(e) => onChange?.(e.target.value)}
                    name={name}
                    placeholder={placeholder}
                    id={uniqueID}
                    rows={6}
                    aria-invalid={hasError}
                    aria-describedby={
                        hasError ? `${uniqueID}-error` : undefined
                    }
                    className={`${inputClassName} resize-none p-4 sm:p-5 custom-scroll`}
                />
            ) : (
                <div className="relative">
                    {icon && (
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40"
                        >
                            {icon}
                        </span>
                    )}

                    <input
                        value={value}
                        onChange={(e) => onChange?.(e.target.value)}
                        name={name}
                        placeholder={placeholder}
                        id={uniqueID}
                        type={inputType}
                        aria-invalid={hasError}
                        dir="rtl"
                        aria-describedby={
                            hasError ? `${uniqueID}-error` : undefined
                        }
                        autoComplete="off"
                        className={`
                            ${inputClassName}
                            h-12
                            ${icon || isPassword ? "pl-11" : "pl-4.5"}
                            pr-4.5
                        `}
                    />

                    {isPassword && (
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={
                                showPassword
                                    ? "مخفی کردن رمز عبور"
                                    : "نمایش رمز عبور"
                            }
                            aria-pressed={showPassword}
                            className="
                                absolute left-3 top-1/2
                                -translate-y-1/2
                                rounded-md text-foreground/40
                                transition-colors
                                hover:text-primary
                                focus-visible:outline-none
                            "
                        >
                            {showPassword ? (
                                <EyeOff size={18} />
                            ) : (
                                <Eye size={18} />
                            )}
                        </button>
                    )}
                </div>
            )}

            {hasError && (
                <p
                    id={`${uniqueID}-error`}
                    className="text-xs font-medium text-red-500"
                    role="alert"
                >
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;
