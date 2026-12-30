import DashboardHeaderSection from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";
import ProductHeroBoxWrapper from "@/features/dashboard/admin/products/components/ProductHeroBoxWrapper";
import { Suspense } from "react";
import FilterProductsWrapper from "@/features/dashboard/admin/products/components/FilterProductsWrapper";
import DashboardProductCardWrapper from "@/features/dashboard/admin/products/components/DashboardProductCardWrapper";

type SearchParams = {
    search?: string;
    category?: string;
    status?: string;
    sort?: string;
};
type PageProps = {
    searchParams: Promise<SearchParams>;
};

const Page = async ({ searchParams }: PageProps) => {

    const params = await searchParams;


    return (
        <div className="space-y-8 bg-bg-surface border-border-strong shadow-normal mt-8 w-full rounded-2xl p-8 md:border">
            <DashboardHeaderSection
                title="مدیریت محصولات"
                desc="مشاهده، جست‌وجو و مدیریت محصولات فروشگاه"
                link="افزودن محصول جدید"
                href="/admin/products/create"
            />

            <Suspense fallback={null}>
                <ProductHeroBoxWrapper />
            </Suspense>

            <Suspense fallback={null}>
                <FilterProductsWrapper />
            </Suspense>


            <DashboardProductCardWrapper search={params.search} category={params.category} status={params.status} sort={params.sort} />

        </div>
    );
};

export default Page;
