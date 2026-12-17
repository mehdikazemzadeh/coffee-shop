
const ProductCarouselSkeleton = () => {
    return (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
                <div
                    key={index}
                    className="animate-pulse rounded-2xl border border-border bg-card p-3"
                >
                    <div className="aspect-square rounded-xl bg-muted" />

                    <div className="mt-4 space-y-3">
                        <div className="h-4 w-3/4 rounded-md bg-muted" />
                        <div className="h-3 w-1/2 rounded-md bg-muted" />

                        <div className="flex justify-between pt-3">
                            <div className="h-5 w-20 rounded-md bg-muted" />
                            <div className="h-8 w-8 rounded-full bg-muted" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductCarouselSkeleton;
