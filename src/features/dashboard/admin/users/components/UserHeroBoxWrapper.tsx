import {
    Ban,
    Package, PackageX,
    Percent, ShieldCheck, Store, UserCheck, Users,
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
            // value: stats.totalUsers,
            icon: Users,
        },
        {
            id: 2,
            title: "کاربران عادی",
            // value: stats.activeUsers,
            icon: UserCheck,
        },
        {
            id: 3,
            title: "فروشندگان",
            // value: stats.totalSellers,
            icon: Store,
        },  {
            id: 4,
            title: "ادمین‌ها",
            // value: stats.totalAdmins,
            icon: ShieldCheck,
        },

        {
            id: 5,
            title: "کاربران مسدود شده",
            // value: stats.bannedUsers,
            icon: Ban,
        },

    ];

    return (
        <div className="grid grid-cols-1 gap-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-5 md:gap-x-2">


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