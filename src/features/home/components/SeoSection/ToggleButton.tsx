"use client"

import { Minus, Plus } from "lucide-react";


type ToggleButtonProps = {
    expanded: boolean;
    onToggle: () => void;
};



const ToggleButton = ({ expanded, onToggle }: ToggleButtonProps) => {
    return (
        <>
            {/* Gradient */}
            <div
                aria-hidden="true"
                className={`from-bg-surface to-bg-surface/0 pointer-events-none absolute inset-x-0 bottom-0 h-45 rounded-b-xl bg-gradient-to-t from-20% transition-opacity duration-500 ${
                    expanded ? "opacity-0" : "opacity-100"
                }`}
            />

            {/* Button */}
            <div className="absolute inset-x-0 bottom-0 flex h-45 items-end justify-center">
                <button
                    type="button"
                    onClick={onToggle}
                    aria-expanded={expanded}
                    aria-controls="seo-content"
                    aria-label={expanded ? "نمایش کمتر" : "نمایش بیشتر"}
                    className="shadow-base border-border-default bg-bg-surface flex-center size-10 translate-y-5 cursor-pointer rounded-xl border"
                >
                    <span
                        className={`transition-transform duration-500 ${
                            expanded ? "rotate-180" : "rotate-0"
                        }`}
                    >
                        {expanded ? <Minus size={20} /> : <Plus size={20} />}
                    </span>{" "}
                </button>
            </div>
        </>
    );
};

export default ToggleButton;