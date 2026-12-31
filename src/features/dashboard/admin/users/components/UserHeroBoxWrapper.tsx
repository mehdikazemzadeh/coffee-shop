import {
    Ban,
    Package, PackageX,
    Percent, Users,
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
            title: "کل کاربران",
            value: stats.totalProducts,
            icon: Users,
        },
        {
            id: 2,
            title: "ادمین ها",
            value: stats.outOfStock,
            icon: PackageX,
        },
        {
            id: 3,
            title: "فروشندگان",
            value: `${stats.averageDiscount}٪`,
            icon: Percent,
        },
        {
            id: 4,
            title: "کاربران بن شده",
            value: "۱۲,۵۰۰,۰۰۰",
            icon: Ban,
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