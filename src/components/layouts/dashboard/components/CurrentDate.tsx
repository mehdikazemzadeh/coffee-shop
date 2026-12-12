"use client";

import { useEffect, useState } from "react";

const CurrentDate = ({ className = "" }: { className?: string }) => {
    const [date, setDate] = useState("");

    useEffect(() => {
        setDate(
            new Date().toLocaleDateString("fa-IR", {
                weekday: "long",
                month: "long",
                day: "numeric",
            }),
        );
    }, []);

    return (
        <span className={className}>
            {date || (
                <span className="bg-border-default/60 block h-5 w-16 animate-pulse rounded-full" />
            )}
        </span>
    );
};

export default CurrentDate;
