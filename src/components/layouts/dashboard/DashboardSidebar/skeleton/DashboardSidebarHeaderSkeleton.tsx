
const DashboardSidebarHeaderSkeleton = () => {
    return (
        <div className="relative mb-6 flex items-center gap-x-3 border-b border-border-default pb-6 animate-pulse">

            {/* Profile Image */}
            <div className="size-12 shrink-0 rounded-full bg-border-default" />

            {/* User Information */}
            <div className="flex min-w-0 flex-1 flex-col gap-y-2.5">
                <div className="h-3.5 w-24 rounded-md bg-border-default" />
                <div className="h-3 w-32 max-w-full rounded-md bg-border-default" />
            </div>

        </div>
    );
};

export default DashboardSidebarHeaderSkeleton;
