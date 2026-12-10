import React from "react";

type InputType = {
    label: string,
    value: string | number,
    name: string,
    placeHolder?: string,
    type?: React.HTMLInputTypeAttribute,
    onChange?: (value: string) => void,
    fullWidth?: boolean,
    textarea?: boolean,
    error?: string;

}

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

    const uniqueID = crypto.randomUUID();

    const hasError = Boolean(error);

    const cardClassName = `*:block w-full space-y-3 ${
        fullWidth ? "col-span-2" : ""
    }`;

    const inputClassName = `
        w-full rounded-lg border px-4.5 text-sm font-medium
        transition-colors outline-none
        placeholder:text-xs disabled:cursor-not-allowed disabled:opacity-50
        ${
        hasError
            ? "border-red-400 text-red-600 placeholder:text-red-300 focus:border-red-500"
            : "border-gray-300 text-zinc-700 placeholder:text-gray-400 focus:border-orange-300"
    }
    `;


    return (
        <div className={`text-foreground ${cardClassName}`}>
            <label className="text-xs font-medium text-zinc-600" htmlFor={uniqueID}>
                {label}
            </label>

            {textarea ? (
                <textarea
                    value={value}
                    onChange={(e) => onChange?.(e.target.value)}
                    name={name}
                    placeholder={placeHolder ? placeHolder : "\"لطفا این فیلد را تکمیل بفرمایید."}
                    id={uniqueID}
                    cols={30}
                    rows={6}
                    aria-invalid={hasError}
                    aria-describedby={hasError ? `${uniqueID}-error` : undefined}
                    className={`${inputClassName} custom-scrollbar resize-none p-5`}
                ></textarea>
            ) : (
                <input
                    value={value}
                    onChange={(e) => onChange?.(e.target.value)}
                    name={name}
                    placeholder={placeHolder ? placeHolder : "\"لطفا این فیلد را تکمیل بفرمایید."}
                    id={uniqueID}
                    type={type}
                    aria-invalid={hasError}
                    aria-describedby={hasError ? `${uniqueID}-error` : undefined}
                    className={`${inputClassName} h-11`}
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