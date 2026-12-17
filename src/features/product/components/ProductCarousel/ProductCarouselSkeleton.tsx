const ProductCarouselSkeleton = () => {
    return (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
                <div
                    key={index}
                    className="border-border bg-card animate-pulse rounded-2xl border p-3"
                >
                    <div className="bg-muted aspect-square rounded-xl" />

                    <div className="mt-4 space-y-3">
                        <div className="bg-muted h-4 w-3/4 rounded-md" />
                        <div className="bg-muted h-3 w-1/2 rounded-md" />

                        <div className="flex justify-between pt-3">
                            <div className="bg-muted h-5 w-20 rounded-md" />
                            <div className="bg-muted h-8 w-8 rounded-full" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductCarouselSkeleton;
