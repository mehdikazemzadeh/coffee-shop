import DashboardProductCard from "@/features/dashboard/admin/products/components/DashboardProductCard";
import { getAdminProducts } from "@/features/dashboard/admin/products/data/product";

type DashboardProductCardWrapperProps = {
    search?: string;
    category?: string;
    status?: string;
    sort?: string;
};

const DashboardProductCardWrapper = async ({
                                               search,
                                               category,
                                               status,
                                               sort,
                                           }: DashboardProductCardWrapperProps) => {

    const products = await getAdminProducts({
        search,
        category,
        status,
        sort,
    });

    if (!products.length) {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-center">
                <p className="text-sm text-text-secondary">
                    محصولی با این مشخصات پیدا نشد.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-2 md:grid-cols-3 2xl:grid-cols-4 lg:gap-4">
            {products.map((product) => (
                <DashboardProductCard
                    key={product.id}
                    product={product}
                />
            ))}
        </div>
    );
};

export default DashboardProductCardWrapper;