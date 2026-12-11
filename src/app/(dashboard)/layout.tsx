import { Suspense } from "react";
import DashboardGuard from "@/components/layouts/dashboard/components/DashboardGuard";
import DashboardSkeleton from "@/components/layouts/dashboard/components/DashboardSkeleton";
export const instant = false;

export default function RootLayout({ children,}: LayoutProps<"/">) {
    return (

        <section className="flex lg:items-start lg:gap-x-8 lg:p-9 max-w-[1440px] mx-auto">
                <Suspense fallback={<DashboardSkeleton/>}>
                    <DashboardGuard>
                        {children}
                    </DashboardGuard>
                </Suspense>

        </section>


    );
}