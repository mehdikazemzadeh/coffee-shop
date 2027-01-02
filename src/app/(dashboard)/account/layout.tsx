import { accountNavigation } from "@/components/layouts/dashboard/navigation";
import { Suspense } from "react";
import DashboardSkeleton from "@/components/layouts/dashboard/components/DashboardSkeleton";
import DashboardGuard from "@/components/layouts/dashboard/components/DashboardGuard";
import DashboardMenu from "@/components/layouts/dashboard/DashboardMenu";
import DashboardSidebarContent from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebarContent";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <DashboardMenu
            sidebar={
                <DashboardSidebarContent
                    navigation={accountNavigation}
                    basePath="/account"
                />
            }
        >
            <main className="w-full">
                <section
                    className="bg-bg-surface border-border-strong shadow-normal mt-6 w-full rounded-2xl p-8 md:border lg:mt-4 lg:rounded-2xl xl:mt-8 ">
                    <Suspense fallback={<DashboardSkeleton />}>
                        <DashboardGuard>
                            {children}
                        </DashboardGuard>
                    </Suspense>
                </section>
            </main>
        </DashboardMenu>
    );
}
