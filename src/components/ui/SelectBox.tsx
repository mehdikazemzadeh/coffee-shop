"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

type SelectOption = {
    label: string;
    value: string;
};

type SelectBoxProps = {
    label?: string;
    name: string;
    value?: string;
    placeholder?: string;
    options: SelectOption[];
    onChange?: (value: string) => void;
    error?: string;
    disabled?: boolean;
    className?: string;
    emptyText?: string;
    selectedLabelPrefix?: string;
};

const SelectBox = ({
    label,
    name,
    value = "",
    placeholder = "انتخاب کنید...",
    options = [],
    onChange,
    error,
    disabled = false,
    className = "",
    emptyText = "",
    selectedLabelPrefix = ""
}: SelectBoxProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find((option) => option.value === value);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSelect = (optionValue: string) => {
        onChange?.(optionValue);
        setIsOpen(false);
    };

    return (
        <div
            ref={containerRef}
            className={`relative w-full min-w-0 ${className}`}
        >
            {label && (
                <label
                    htmlFor={name}
                    className="text-foreground/80 mb-2 block text-xs font-medium select-none"
                >
                    {label}
                </label>
            )}

            <input type="hidden" name={name} value={value} />
            <button
                id={name}
                type="button"
                disabled={disabled}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((prev) => !prev)}
                className={`flex h-12 w-full items-center justify-between gap-3 rounded-lg border px-3 text-sm transition-colors outline-none ${
                    error
                        ? "border-red-500"
                        : "border-border-default focus:border-primary"
                } bg-bg-surface text-foreground disabled:cursor-not-allowed disabled:opacity-50`}
            >
                <span
                    className={
                        !selectedOption ? "text-foreground/50 text-xs" : ""
                    }
                >
                    {selectedOption ? `${selectedLabelPrefix}${selectedOption.label}` : placeholder}
                </span>

                <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                    }`}
                />
            </button>

            {isOpen && (
                <div
                    role="listbox"
                    className="custom-scroll border-border-default bg-bg-surface shadow-normal absolute top-full right-0 z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-lg border p-1"
                >
                    {options.length > 0 ? (
                        options.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                role="option"
                                aria-selected={value === option.value}
                                onClick={() => handleSelect(option.value)}
                                className="hover:bg-border-subtle flex w-full items-center justify-between rounded-md px-3 py-2.5 text-right text-sm transition-colors"
                            >
                                {option.label}

                                {value === option.value && (
                                    <Check size={16} className="text-primary" />
                                )}
                            </button>
                        ))
                    ) : (
                        <p className="text-muted-foreground px-3 py-4 text-center text-xs">
                            {emptyText}
                        </p>
                    )}
                </div>
            )}

            {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
        </div>
    );
};

export default SelectBox;
