import ProductHeroBox from "@/components/dashboard/common/DashboardHeroBox";
import {
    Package,
    PackageX,
    Percent,
    Wallet,
} from "lucide-react";
import { getProductStats } from "@/features/dashboard/admin/products/data/product";
import { connection } from "next/server";
import DashboardHeroBox from "@/components/dashboard/common/DashboardHeroBox";



const ProductHeroBoxWrapper = async () => {
await connection()
    const stats = await getProductStats()

    const cards = [
        {
            id: 1,
            title: "کل محصولات",
            value: stats.totalProducts,
            icon: Package,
        },
        {
            id: 2,
            title: "محصولات ناموجود",
            value: stats.outOfStock,
            icon: PackageX,
        },
        {
            id: 3,
            title: "میانگین تخفیف",
            value: `${stats.averageDiscount}٪`,
            icon: Percent,
        },
        {
            id: 4,
            title: "کل فروش (تومان)",
            value: "۱۲,۵۰۰,۰۰۰",
            icon: Wallet,
        },

    ];

    return (
        <div className="grid grid-cols-1 gap-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 md:gap-x-2">


            {
                cards.map((item) => (
                    <DashboardHeroBox key={item.id} title={item.title} value={item.value}
                                    icon={item.icon} />
                ))
            }

        </div>
    );
};

export default ProductHeroBoxWrapper;