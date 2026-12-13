import { sellerNavigation } from "@/components/layouts/dashboard/navigation";
import { Suspense } from "react";
import DashboardSkeleton from "@/components/layouts/dashboard/components/DashboardSkeleton";
import DashboardGuardSeller from "@/components/layouts/dashboard/components/DashboardGuardSeller";
import DashboardMenu from "@/components/layouts/dashboard/DashboardMenu";
import DashboardSidebarContent from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebarContent";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <DashboardMenu sidebar={
                           <DashboardSidebarContent
                               navigation={sellerNavigation}
                               basePath="/admin"
                           />
                       }>


            <main className="w-full">
                <section
                    className="bg-bg-surface border-border-strong shadow-normal w-full mt-6 rounded-2xl lg:rounded-2xl p-8 md:border lg:mt-4 xl:mt-8">
                    <Suspense fallback={<DashboardSkeleton />}>
                        <DashboardGuardSeller>{children}</DashboardGuardSeller>
                    </Suspense>
                </section>
            </main>
        </DashboardMenu>
    );
}
