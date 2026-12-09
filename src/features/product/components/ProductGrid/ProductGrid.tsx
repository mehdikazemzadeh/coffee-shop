import ProductCard from "@/features/product/components/ProductCard";

const ProductGrid = () => {
    return (
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-3 lg:grid-cols-4 lg:gap-3 xl:gap-4 2xl:gap-5">
            {Array.from({ length: 8 }).map((_, index) => (
                <ProductCard key={index} />
            ))}
        </div>
    );
};

export default ProductGrid;
