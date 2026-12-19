"use client";

import React, { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

type InputType = {
    label?: string;
    name?: string;
    value?: string | number;
    defaultValue?: string | number;
    placeHolder?: string;
    type?: React.HTMLInputTypeAttribute;
    onChange?: (value: string) => void;
    fullWidth?: boolean;
    textarea?: boolean;
    error?: string;
    icon?: React.ReactNode;
    className?: string;
    classNameWrapper?: string;
};

const Input = ({
    label,
    value,
    defaultValue,
    name,
    placeHolder,
    type = "text",
    onChange,
    fullWidth = false,
    textarea = false,
    error,
    icon,
    className,
    classNameWrapper = ""
}: InputType) => {
    const uniqueID = useId();
    const [showPassword, setShowPassword] = useState(false);

    const hasError = Boolean(error);
    const isPassword = type === "password" && !textarea;

    const inputType = isPassword && showPassword ? "text" : type;

    const wrapperClassName = `
        min-w-0 w-full space-y-3
        ${fullWidth ? "col-span-full" : ""}
        ${classNameWrapper}
    `;

    const inputClassName = `
        w-full min-w-0 rounded-lg border
        bg-bg-surface text-foreground
        text-sm font-medium caret-primary
        placeholder:text-xs placeholder:text-foreground/40
        outline-none transition-colors
        disabled:cursor-not-allowed disabled:opacity-50
        placeholder:select-none
        ${className && className}
        ${
            hasError
                ? "border-red-500/70 focus:border-red-500"
                : "border-border-strong focus:border-primary "
        }
    `;

    const placeholder = placeHolder ?? "لطفاً این فیلد را تکمیل بفرمایید.";

    const inputProps =
        value !== undefined
            ? { value }
            : defaultValue !== undefined
              ? { defaultValue }
              : {};
    return (
        <div className={wrapperClassName}>
            {label && (
                <label
                    className="text-foreground/80 block text-xs font-medium select-none"
                    htmlFor={uniqueID}
                >
                    {label}
                </label>
            )}
            {textarea ? (
                <textarea
                    {...inputProps}
                    onChange={(e) => onChange?.(e.target.value)}
                    name={name}
                    placeholder={placeholder}
                    id={uniqueID}
                    rows={6}
                    aria-invalid={hasError}
                    aria-describedby={
                        hasError ? `${uniqueID}-error` : undefined
                    }
                    className={`${inputClassName} custom-scroll resize-none p-4 placeholder:select-none sm:p-5`}
                />
            ) : (
                <div className="relative">
                    {icon && (
                        <span
                            aria-hidden="true"
                            className="text-foreground/40 pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
                        >
                            {icon}
                        </span>
                    )}

                    <input
                        {...inputProps}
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
                        className={` ${inputClassName} h-12 ${icon || isPassword ? "pl-11" : "pl-4.5"} pr-4.5`}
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
                            className="text-foreground/40 hover:text-primary absolute top-1/2 left-3 -translate-y-1/2 rounded-md transition-colors focus-visible:outline-none"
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
