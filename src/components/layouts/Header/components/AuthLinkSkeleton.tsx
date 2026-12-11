
const AuthLinkSkeleton = () => {
    return (
        <div
            className="hidden h-10 w-28 animate-pulse items-center justify-center gap-x-2.5 md:flex"
            aria-hidden="true"
        >
            <div className="h-9 w-full rounded-lg bg-border-strong/80" />
        </div>
    );
};

export default AuthLinkSkeleton;
