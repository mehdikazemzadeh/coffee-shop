import React from "react";

type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

const Skeleton = ({ className = "", ...props }: SkeletonProps) => (
    <div
        className={`bg-border-default/60 animate-pulse rounded-xl ${className}`}
        {...props}
    />
);

const DashboardSkeleton = () => {
    return (
        <div className="space-y-6 p-4 sm:p-6">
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
                        className="bg-bg-surface shadow-normal rounded-2xl p-5"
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
                <div className="bg-bg-surface shadow-normal rounded-2xl p-5 xl:col-span-2">
                    <div className="mb-7 flex items-center justify-between">
                        <Skeleton className="h-5 w-32" />
                        <Skeleton className="h-9 w-24" />
                    </div>

                    <div className="flex h-64 items-end gap-3">
                        {[
                            45, 70, 55, 85, 60, 95,
                            50, 75, 65, 90, 55, 80,
                        ].map((height, index) => (
                            <Skeleton
                                key={index}
                                className="flex-1 rounded-t-lg rounded-b-none"
                                style={{ height: `${height}%` }}
                            />
                        ))}
                    </div>
                </div>

                {/* Side panel */}
                <div className="bg-bg-surface shadow-normal rounded-2xl p-5">
                    <Skeleton className="mb-7 h-5 w-32" />

                    <div className="space-y-6">
                        {Array.from({ length: 5 }).map((_, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3"
                            >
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
        </div>
    );
};

export default DashboardSkeleton;
