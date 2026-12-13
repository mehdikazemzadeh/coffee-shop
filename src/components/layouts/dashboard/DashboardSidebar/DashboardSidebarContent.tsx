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
            <div className="">
                <Suspense fallback={<DashboardSidebarHeaderSkeleton />}>
                    <DashboardSidebarHeader />
                </Suspense>

                <div className="border-b-border-default mb-6 flex flex-col gap-y-7 border-b lg:px-2 xl:px-4 pb-6 lg:text-sm xl:text-base">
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
    );
};

export default DashboardSidebarContent;
