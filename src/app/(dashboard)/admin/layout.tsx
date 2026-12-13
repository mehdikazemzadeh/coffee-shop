import { adminNavigation } from "@/components/layouts/dashboard/navigation";
import { Suspense } from "react";
import DashboardSkeleton from "@/components/layouts/dashboard/components/DashboardSkeleton";
import DashboardGuardAdmin from "@/components/layouts/dashboard/components/DashboardGuardAdmin";
import DashboardSidebarContent from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebarContent";
import DashboardMenu from "@/components/layouts/dashboard/DashboardMenu";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (

        <DashboardMenu sidebar={
                           <DashboardSidebarContent
                               navigation={adminNavigation}
                               basePath="/admin"
                           />
                       }>


            <main className="w-full">
                <section
                    className="bg-bg-surface border-border-strong shadow-normal w-full mt-6 rounded-2xl lg:rounded-2xl p-8 md:border lg:mt-4 xl:mt-8">
                    <Suspense fallback={<DashboardSkeleton />}>
                        <DashboardGuardAdmin>{children}</DashboardGuardAdmin>
                    </Suspense>
                </section>
            </main>
        </DashboardMenu>


    );
}
