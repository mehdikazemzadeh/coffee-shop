const AuthLinkSkeleton = () => {
    return (
        <div
            className="hidden h-10 w-full animate-pulse items-center justify-center gap-x-2.5 md:flex"
            aria-hidden="true"
        >
            <div className="h-9 w-26 animate-pulse rounded-lg bg-black/10 dark:bg-white/10" />
        </div>
    );
};

export default AuthLinkSkeleton;
