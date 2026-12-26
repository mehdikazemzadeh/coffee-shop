import DashboardProductCard from "@/features/dashboard/admin/products/components/DashboardProductCard";
import { getAdminProducts } from "@/features/dashboard/admin/products/data/product";

const DashboardProductCardWrapper = async () => {

    const products = await getAdminProducts()

    return (
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-2 md:grid-cols-3 2xl:grid-cols-4 lg:gap-4">

            {
                products.toReversed().map((product) => (
                    <DashboardProductCard key={product.id} product={product}/>
                ))
            }

        </div>
    );
};

export default DashboardProductCardWrapper;