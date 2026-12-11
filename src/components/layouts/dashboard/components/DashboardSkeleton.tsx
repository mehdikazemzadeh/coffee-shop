
import React from "react";


type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

const Skeleton = ({ className = "", ...props }: SkeletonProps) => (
    <div
        className={`animate-pulse rounded-xl bg-border-default/60 ${className}`}
        {...props}
    />
);
const DashboardSkeleton = () => {
    return (
        <div className="min-h-screen bg-background p-3 sm:p-5">

            <div className="mx-auto flex max-w-[1440px] gap-5">

                {/* Sidebar */}
                <aside className="hidden w-65 shrink-0 rounded-2xl bg-bg-surface p-7 shadow-normal md:block">

                    {/* Logo */}
                    <div className="mb-12 flex items-center gap-3">
                        <Skeleton className="size-11 rounded-full" />
                        <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-28" />
                            <Skeleton className="h-3 w-20" />
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="mb-8 space-y-7 border-b border-border-default pb-7">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div key={index} className="flex items-center gap-4 px-4">
                                <Skeleton className="size-5 rounded-md" />
                                <Skeleton className="h-4 w-28" />
                            </div>
                        ))}
                    </div>

                    {/* Logout */}
                    <div className="flex items-center gap-4 px-4">
                        <Skeleton className="size-5 rounded-md" />
                        <Skeleton className="h-4 w-20" />
                    </div>

                </aside>

                {/* Main */}
                <main className="min-w-0 flex-1 space-y-5">

                    {/* Header */}
                    <header className="flex h-22 items-center justify-between rounded-2xl w-264 bg-bg-surface px-5 shadow-normal sm:px-7">

                        <Skeleton className="h-11 w-40 sm:w-85" />

                        <div className="flex items-center gap-4 sm:gap-6">
                            <Skeleton className="size-6 rounded-full" />
                            <Skeleton className="hidden size-6 rounded-full sm:block" />
                            <Skeleton className="size-6 rounded-full" />
                            <Skeleton className="hidden h-10 w-px sm:block" />
                            <Skeleton className="hidden h-4 w-26 sm:block" />
                        </div>

                    </header>

                    {/* Page content */}
                    <section className="space-y-6 rounded-2xl">

                        {/* Page title */}
                        <div className="space-y-3">
                            <Skeleton className="h-7 w-36" />
                            <Skeleton className="h-4 w-52" />
                        </div>

                        {/* Statistics */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                            {Array.from({ length: 4 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="rounded-2xl bg-bg-surface p-5 shadow-normal"
                                >
                                    <div className="mb-5 flex items-center justify-between">
                                        <Skeleton className="h-4 w-24" />
                                        <Skeleton className="size-10 rounded-xl" />
                                    </div>

                                    <Skeleton className="mb-3 h-8 w-28" />
                                    <Skeleton className="h-3 w-20" />
                                </div>
                            ))}
                        </div>

                        {/* Main content */}
                        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

                            {/* Chart */}
                            <div className="rounded-2xl bg-bg-surface p-5 shadow-normal xl:col-span-2">
                                <div className="mb-7 flex items-center justify-between">
                                    <Skeleton className="h-5 w-32" />
                                    <Skeleton className="h-9 w-24" />
                                </div>

                                <div className="flex h-64 items-end gap-3">
                                    {[45, 70, 55, 85, 60, 95, 50, 75, 65, 90, 55, 80].map((height, index) => (
                                        <Skeleton
                                            key={index}
                                            className="flex-1 rounded-t-lg rounded-b-none"
                                            style={{ height: `${height}%` }}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Side panel */}
                            <div className="rounded-2xl bg-bg-surface p-5 shadow-normal">
                                <Skeleton className="mb-7 h-5 w-32" />

                                <div className="space-y-6">
                                    {Array.from({ length: 5 }).map((_, index) => (
                                        <div key={index} className="flex items-center gap-3">
                                            <Skeleton className="size-10 shrink-0 rounded-full" />
                                            <div className="flex-1 space-y-2">
                                                <Skeleton className="h-3 w-28" />
                                                <Skeleton className="h-3 w-20" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>

                    </section>
                </main>
            </div>
        </div>
    );
};

export default DashboardSkeleton;
