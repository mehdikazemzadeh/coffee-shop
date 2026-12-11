import DashboardHeader from "@/components/layouts/dashboard/DashboardHeader";
import DashboardSidebar from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebar";
import { accountNavigation } from "@/components/layouts/dashboard/navigation";
import { Suspense } from "react";
import DashboardSkeleton from "@/components/layouts/dashboard/components/DashboardSkeleton";
import DashboardGuard from "@/components/layouts/dashboard/components/DashboardGuard";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <DashboardSidebar basePath="/admin" navigation={accountNavigation} />
            <main className="w-full">
                <DashboardHeader />

                <section className="bg-bg-surface rounded-2xl shadow-normal w-full h-200 lg:mt-8 ">

                    <Suspense fallback={<DashboardSkeleton/>}>
                        <DashboardGuard>
                            {children}
                        </DashboardGuard>
                    </Suspense>

                </section>

            </main>
        </>
    );
}
