import DashboardHeader from "@/components/layouts/dashboard/DashboardHeader/DashboardHeader";
import DashboardSidebar from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebar";
import { sellerNavigation } from "@/components/layouts/dashboard/navigation";
import { Suspense } from "react";
import DashboardSkeleton from "@/components/layouts/dashboard/components/DashboardSkeleton";
import DashboardGuardSeller from "@/components/layouts/dashboard/components/DashboardGuardSeller";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <DashboardSidebar
                basePath="/seller"
                navigation={sellerNavigation}
            />
            <main className="w-full">
                <DashboardHeader />

                <section className="bg-bg-surface shadow-normal border-border-strong h-200 w-full rounded-2xl border p-8 lg:mt-8">
                    <Suspense fallback={<DashboardSkeleton />}>
                        <DashboardGuardSeller>{children}</DashboardGuardSeller>
                    </Suspense>
                </section>
            </main>
        </>
    );
}
