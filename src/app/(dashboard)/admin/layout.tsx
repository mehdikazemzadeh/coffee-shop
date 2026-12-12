import DashboardHeader from "@/components/layouts/dashboard/DashboardHeader";
import DashboardSidebar from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebar";
import { adminNavigation } from "@/components/layouts/dashboard/navigation";
import { Suspense } from "react";
import DashboardSkeleton from "@/components/layouts/dashboard/components/DashboardSkeleton";
import DashboardGuardAdmin from "@/components/layouts/dashboard/components/DashboardGuardAdmin";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <DashboardSidebar basePath="/admin" navigation={adminNavigation} />
            <main className="w-full">
                <DashboardHeader />

                <section className="bg-bg-surface md:border border-border-strong shadow-normal h-200 w-full rounded-2xl lg:mt-8 p-8">
                    <Suspense fallback={<DashboardSkeleton />}>
                        <DashboardGuardAdmin>{children}</DashboardGuardAdmin>
                    </Suspense>
                </section>
            </main>
        </>
    );
}
