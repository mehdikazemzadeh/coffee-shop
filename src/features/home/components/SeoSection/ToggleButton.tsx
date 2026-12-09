"use client"

import { Minus, Plus } from "lucide-react";


type ToggleButtonProps = {
    expanded: boolean;
    onToggle: () => void;
};



const ToggleButton = ({ expanded, onToggle }: ToggleButtonProps) => {
    return (
        <div className="from-bg-surface to-bg-surface/0 flex h-45 w-full items-end inset-x-0 bottom-0 absolute justify-center rounded-b-xl bg-gradient-to-t from-20% to-100%">
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={expanded}
                aria-label={expanded ? "نمایش کمتر" : "نمایش بیشتر"}
                className="shadow-base border-border-default flex-center bg-bg-surface size-10 translate-y-5 cursor-pointer rounded-xl border"
            >
                {expanded ? <Minus size={20} /> : <Plus size={20} />}
            </button>
        </div>
    );
};

export default ToggleButton;