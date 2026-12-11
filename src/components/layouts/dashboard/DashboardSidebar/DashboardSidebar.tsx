import React, { Suspense } from "react";
import DashboardSidebarHeader from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebarHeader";
import LogoutButton from "@/components/layouts/main/Header/components/LogoutButton";
import ActiveLink from "@/components/layouts/dashboard/DashboardSidebar/ActiveLink";
import DashboardSidebarHeaderSkeleton
    from "@/components/layouts/dashboard/DashboardSidebar/skeleton/DashboardSidebarHeaderSkeleton";

export type NavigationItem = {
    id: number;
    title: string;
    href: string;
    icon: string;
};

type DashboardSidebarProps = {
    navigation: NavigationItem[];
    basePath: string;
};


const DashboardSidebar = async ({ navigation , basePath}: DashboardSidebarProps) => {


    return (
        <aside
            className="-right-65 sm:-right-70 fixed top-0 bottom-0 z-50 md:static lg:sticky lg:top-5 lg:h-max overflow-y-auto text-foreground w-65 sm:w-70 md:w-66 lg:w-70 shrink-0 bg-bg-surface  px-7 py-5 lg:rounded-2xl shadow-normal transition-all duration-300">

            <div className="">

                <Suspense fallback={<DashboardSidebarHeaderSkeleton/>}>
                    <DashboardSidebarHeader />
                </Suspense>


                <div className="flex flex-col gap-y-7 mb-6 pb-6 border-b border-b-border-default px-4">
                    {navigation.map((link) => (
                            <ActiveLink basePath={basePath} link={link} key={link.id}/>

                        ))
                    }
                </div>

                <LogoutButton/>

            </div>

        </aside>
    );
};

export default DashboardSidebar;