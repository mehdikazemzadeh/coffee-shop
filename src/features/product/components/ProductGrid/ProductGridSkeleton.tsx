
const ProductGridSkeleton = () => {
    return (
        <div className="xs:grid-cols-2 grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-3 lg:grid-cols-4 lg:gap-3 xl:gap-4 2xl:gap-5">
            {Array.from({ length: 8 }).map((_, index) => (
                <div
                    key={index}
                    className="animate-pulse rounded-2xl border border-border bg-card p-3"
                >
                    <div className="aspect-square w-full rounded-xl bg-muted" />

                    <div className="mt-4 space-y-3">
                        <div className="h-4 w-3/4 rounded-md bg-muted" />
                        <div className="h-3 w-1/2 rounded-md bg-muted" />

                        <div className="flex items-center justify-between pt-3">
                            <div className="h-5 w-20 rounded-md bg-muted" />
                            <div className="h-9 w-9 rounded-full bg-muted" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductGridSkeleton;
