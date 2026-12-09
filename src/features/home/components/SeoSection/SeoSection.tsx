"use client"

import ToggleButton from "@/features/home/components/SeoSection/ToggleButton";
import SeoSectionContent from "@/features/home/components/SeoSection/SeoSectionContent";
import { useState } from "react";

const SeoSection = () => {

    const [expanded, setExpanded] = useState<boolean>(false);



    return (
        <div className="relative">
            <div
                className={`content-typography  bg-bg-surface text-foreground shadow-normal overflow-hidden rounded-2xl px-6 pt-6 pb-8 sm:px-12 sm:pt-10 ${expanded ? "max-h-1000" : "max-h-100"} transition-all duration-500 ease-in-out `}
                id="seo-content"
            >
                <SeoSectionContent />
            </div>

            <ToggleButton
                expanded={expanded}
                onToggle={() => setExpanded((prev) => !prev)}
            />
        </div>
    );
};

export default SeoSection;