
const CategoriesSectionSkeleton = () => {
    return (
        <div className="grid grid-cols-3 gap-y-6 md:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, index) => (
                <div
                    key={index}
                    className="flex animate-pulse flex-col items-center gap-3"
                >
                    <div className="h-25 w-25 rounded-full bg-muted sm:h-32 sm:w-32 md:h-40 md:w-40 xl:h-50 xl:w-50" />

                    <div className="h-4 w-24 rounded-md bg-muted" />
                </div>
            ))}
        </div>
    );
};

export default CategoriesSectionSkeleton;
