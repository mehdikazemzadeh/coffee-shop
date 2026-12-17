import ProductCard from "@/features/product/components/ProductCard";
import { Product } from "@/features/dashboard/admin/products/types/poroduct.type";


type ProductGridProps = {
    products: Product[];
};

const ProductGrid = async ({products}: ProductGridProps) => {


    return (
        <div className="xs:grid-cols-2 grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-3 lg:grid-cols-4 lg:gap-3 xl:gap-4 2xl:gap-5">
            {
                products.map((product) => (
                    <ProductCard key={product.id} product={product}/>
                ))
            }

        </div>
    );
};

export default ProductGrid;
