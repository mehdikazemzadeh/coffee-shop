import React, { useId } from "react";

type InputType = {
    label: string;
    value: string | number;
    name: string;
    placeHolder?: string;
    type?: React.HTMLInputTypeAttribute;
    onChange?: (value: string) => void;
    fullWidth?: boolean;
    textarea?: boolean;
    error?: string;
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
               }: InputType) => {
    const uniqueID = useId();
    const hasError = Boolean(error);

    const wrapperClassName = `
        min-w-0 w-full space-y-3 custom-scrollbar
        ${fullWidth ? "col-span-full" : ""}
    `;

    const inputClassName = `
        w-full min-w-0 rounded-lg border px-4.5
        bg-ui-surface text-foreground
        text-sm font-medium caret-primary
        placeholder:text-xs placeholder:text-foreground/40
        outline-none transition-colors
        focus:ring-2
        disabled:cursor-not-allowed disabled:opacity-50
        ${
        hasError
            ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/10"
            : "border-border-default focus:border-primary focus:ring-primary/10"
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
                    className={`${inputClassName} custom-scrollbar resize-none p-4 sm:p-5`}
                />
            ) : (
                <input
                    value={value}
                    onChange={(e) => onChange?.(e.target.value)}
                    name={name}
                    placeholder={placeholder}
                    id={uniqueID}
                    type={type}
                    aria-invalid={hasError}
                    aria-describedby={
                        hasError ? `${uniqueID}-error` : undefined
                    }
                    autoComplete="off"
                    className={`${inputClassName} h-12`}
                />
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