import LogoType from "@/components/svgs/logos/LogoType";
import Link from "next/link";
import React, { Suspense } from "react";
import { connection } from "next/server";
import { requireGuest } from "@/lib/auth/auth-guard";
import { AuthLoading } from "@/features/auth/components/AuthLoading";

async function GuestGuard({ children }: { children: React.ReactNode }) {
    await connection();
    await requireGuest();

    return <>{children}</>;
}

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={<AuthLoading />}>
            <GuestGuard>
                <div className="flex-center text-foreground min-h-screen flex-col">
                    <Link href="/">
                        <LogoType className="text-orange-300" />
                    </Link>

                    <div className="bg-bg-surface shadow-normal mt-15 mb-6 w-90 rounded-2xl p-7">
                        {children}
                    </div>

                    <p className="font-regular text-sm select-none">
                        با عضویت در سایت،{" "}
                        <span className="text-primary underline">قوانین</span> و
                        شرایط Coffee را پذیرفته اید.
                    </p>
                </div>
            </GuestGuard>
        </Suspense>
    );
}
