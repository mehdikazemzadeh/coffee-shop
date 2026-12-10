"use client";

import { useEffect, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";

type NetworkStatusType = "online" | "offline" | "reconnected";

const NetworkStatus = () => {
    const [status, setStatus] = useState<NetworkStatusType>("online");

    useEffect(() => {
        setStatus(navigator.onLine ? "online" : "offline");

        const handleOnline = () => {
            setStatus((current) =>
                current === "offline" ? "reconnected" : current
            );
        };

        const handleOffline = () => {
            setStatus("offline");
        };

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };
    }, []);

    useEffect(() => {
        if (status !== "reconnected") return;

        const timer = setTimeout(() => {
            setStatus("online");
        }, 2000);

        return () => clearTimeout(timer);
    }, [status]);

    // if (status === "online") return null;

    const isReconnected = status === "reconnected";

    return (
        <div
            dir="rtl"
            role={isReconnected ? "status" : "alert"}
            aria-live={isReconnected ? "polite" : "assertive"}
            className={`fixed bottom-5 left-1/2 z-[100] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 transition-all items-center gap-3 rounded-2xl border bg-bg-surface p-4 shadow-normal ${
                status === "online"
                    ? "translate-y-full pointer-events-none opacity-0"
                    : "translate-y-0 opacity-100"
            } ${
                isReconnected
                    ? "border-green-500/20"
                    : "border-brand-copper-700/15"
            }`}
        >
            {/* Icon */}
            <div
                className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
                    isReconnected
                        ? "bg-green-500/10 text-green-500"
                        : "bg-primary/10 text-brand-copper-700"
                }`}
            >
                {isReconnected ? (
                    <Wifi size={21} strokeWidth={1.8} />
                ) : (
                    <WifiOff size={21} strokeWidth={1.8} />
                )}
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
                <p className="font-body text-sm font-bold text-text-primary">
                    {isReconnected
                        ? "اتصال اینترنت برقرار شد!"
                        : "اتصال اینترنت قطع شده است"}
                </p>

                <p className="mt-1 font-body text-xs leading-6 text-text-secondary">
                    {isReconnected
                        ? "اکنون می‌توانید به استفاده از سایت ادامه دهید."
                        : "لطفاً اتصال اینترنت یا شبکه خود را بررسی کنید."}
                </p>
            </div>
        </div>
    );
};

export default NetworkStatus;