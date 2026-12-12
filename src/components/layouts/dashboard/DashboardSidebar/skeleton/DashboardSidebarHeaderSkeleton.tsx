const DashboardSidebarHeaderSkeleton = () => {
    return (
        <div className="border-border-default relative mb-6 flex animate-pulse items-center gap-x-3 border-b pb-6">
            {/* Profile Image */}
            <div className="bg-border-default size-12 shrink-0 rounded-full" />

            {/* User Information */}
            <div className="flex min-w-0 flex-1 flex-col gap-y-2.5">
                <div className="bg-border-default h-3.5 w-24 rounded-md" />
                <div className="bg-border-default h-3 w-32 max-w-full rounded-md" />
            </div>
        </div>
    );
};

export default DashboardSidebarHeaderSkeleton;
