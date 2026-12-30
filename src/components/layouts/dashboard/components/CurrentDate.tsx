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

        <>

            {
                date ? (
                    <span className={className}>
                        {date}
                    </span>
                ) : (
                    <span className="bg-border-default/60 block h-7.5 w-25 animate-pulse rounded-lg" />
                )
            }


        </>

    );
};

export default CurrentDate;
