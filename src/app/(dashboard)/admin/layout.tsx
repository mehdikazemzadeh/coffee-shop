import { adminNavigation } from "@/components/layouts/dashboard/navigation";
import { Suspense } from "react";
import DashboardSkeleton from "@/components/layouts/dashboard/components/DashboardSkeleton";
import DashboardGuardAdmin from "@/components/layouts/dashboard/components/DashboardGuardAdmin";
import DashboardSidebarContent from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebarContent";
import DashboardMenu from "@/components/layouts/dashboard/DashboardMenu";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <DashboardMenu
            sidebar={
                <DashboardSidebarContent
                    navigation={adminNavigation}
                    basePath="/admin"
                />
            }
        >
            <main className="w-full">
                <section className="">
                    <Suspense fallback={<DashboardSkeleton />}>
                        <DashboardGuardAdmin>{children}</DashboardGuardAdmin>
                    </Suspense>
                </section>
            </main>
        </DashboardMenu>
    );
}
