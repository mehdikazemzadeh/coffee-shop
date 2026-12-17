import Input from "@/components/ui/Input";
import { SearchIcon } from "lucide-react";
import DashboardHeaderSection from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";
import ProductHeroBoxWrapper from "@/features/dashboard/admin/products/components/ProductHeroBoxWrapper";
import { Suspense } from "react";

const Page = () => {
    return (
        <div className="space-y-8">
            <DashboardHeaderSection
                title="مدیریت محصولات"
                desc="مشاهده، جست‌وجو و مدیریت محصولات فروشگاه"
                link="افزودن محصول جدید"
                href="/admin/products/create"
            />

            <Suspense fallback={null}>
                <ProductHeroBoxWrapper/>

            </Suspense>

            <Input
                className="h-13!"
                icon={<SearchIcon />}
                placeHolder="جستجو در دسته بندی ها ..."
                name="search"
            />

            <div className="border-border-strong overflow-hidden rounded-xl border"></div>
        </div>
    );
};

export default Page;
