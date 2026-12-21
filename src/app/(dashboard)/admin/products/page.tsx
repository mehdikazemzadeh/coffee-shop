import DashboardHeaderSection from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";
import ProductHeroBoxWrapper from "@/features/dashboard/admin/products/components/ProductHeroBoxWrapper";
import { Suspense } from "react";
import FilterProductsWrapper from "@/features/dashboard/admin/products/components/FilterProductsWrapper";
import DashboardProductCardWrapper from "@/features/dashboard/admin/products/components/DashboardProductCardWrapper";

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

            <Suspense fallback={null}>
                <FilterProductsWrapper/>
            </Suspense>


                <DashboardProductCardWrapper/>

        </div>
    );
};

export default Page;
