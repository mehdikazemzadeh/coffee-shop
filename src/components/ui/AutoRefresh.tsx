"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

interface AutoRefreshProps {
    interval?: number;
}

const AutoRefresh = ({ interval = 15_000 }: AutoRefreshProps) => {
    const router = useRouter();
    const lastRefresh = useRef(Date.now());

    useEffect(() => {
        const refresh = () => {
            if (document.visibilityState !== "visible") return;

            lastRefresh.current = Date.now();
            router.refresh();
        };

        const timer = setInterval(refresh, interval);

        const handleVisibilityChange = () => {
            if (
                document.visibilityState === "visible" &&
                Date.now() - lastRefresh.current >= interval
            ) {
                refresh();
            }
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            clearInterval(timer);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, [router, interval]);

    return null;
};

export default AutoRefresh;