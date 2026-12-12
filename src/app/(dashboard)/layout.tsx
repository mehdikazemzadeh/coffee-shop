import { Suspense } from "react";
import DashboardGuardAdmin from "@/components/layouts/dashboard/components/DashboardGuardAdmin";
import DashboardSkeleton from "@/components/layouts/dashboard/components/DashboardSkeleton";

export const instant = false;

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <section className="mx-auto flex max-w-[1440px] lg:items-start lg:gap-x-8 lg:p-9">
            {children}
        </section>
    );
}
