import { Suspense } from "react";
import FilterProductsWrapper from "@/features/dashboard/admin/products/components/FilterProductsWrapper";
import UserHeroBoxWrapper from "@/features/dashboard/admin/users/components/UserHeroBoxWrapper";
import CreateCategoryActionWrapper from "@/features/dashboard/admin/categories/components/CreateCategoryActionWrapper";

const Page = () => {
    return (
        <div
            className="space-y-8 bg-bg-surface border-border-strong shadow-normal mt-8 w-full rounded-2xl p-8 md:border">
            <CreateCategoryActionWrapper/>

            <Suspense fallback={null}>
                <UserHeroBoxWrapper />
            </Suspense>

            <Suspense fallback={null}>
                <FilterProductsWrapper />
            </Suspense>


        </div>
    );
};

export default Page;