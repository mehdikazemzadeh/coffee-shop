import DashboardHeader from "@/components/layouts/dashboard/DashboardHeader";
import DashboardSidebar from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebar";
import { adminNavigation } from "@/components/layouts/dashboard/navigation";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <>


            <DashboardSidebar basePath="/admin" navigation={adminNavigation} />
            <main className="w-full">
                <DashboardHeader />

                <section className="bg-bg-surface rounded-2xl shadow-normal w-full h-200 lg:mt-8 ">

                    {children}
                </section>

            </main>


        </>
    );
}
