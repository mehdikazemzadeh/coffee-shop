import React, { Suspense } from "react";
import DashboardSidebarHeader from "@/components/layouts/dashboard/DashboardSidebar/DashboardSidebarHeader";
import LogoutButton from "@/components/layouts/main/Header/components/LogoutButton";
import ActiveLink from "@/components/layouts/dashboard/DashboardSidebar/ActiveLink";
import DashboardSidebarHeaderSkeleton from "@/components/layouts/dashboard/DashboardSidebar/skeleton/DashboardSidebarHeaderSkeleton";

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

const DashboardSidebarContent = async ({
                                    navigation,
                                    basePath,
                                }: DashboardSidebarProps) => {
    return (
        <aside className="text-foreground bg-bg-surface border-border-strong shadow-normal fixed top-0 -right-65 bottom-0 z-50 w-65 shrink-0 overflow-y-auto px-7 py-5 transition-all duration-300 select-none sm:-right-70 sm:w-70 md:static md:w-66 md:border lg:sticky lg:top-5 lg:h-max lg:w-70 lg:rounded-2xl">
            <div className="">
                <Suspense fallback={<DashboardSidebarHeaderSkeleton />}>
                    <DashboardSidebarHeader />
                </Suspense>

                <div className="border-b-border-default mb-6 flex flex-col gap-y-7 border-b px-4 pb-6">
                    {navigation.map((link) => (
                        <ActiveLink
                            basePath={basePath}
                            link={link}
                            key={link.id}
                        />
                    ))}
                </div>

                <LogoutButton />
            </div>
        </aside>
    );
};

export default DashboardSidebarContent;
