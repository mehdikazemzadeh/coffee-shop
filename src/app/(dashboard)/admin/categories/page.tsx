import { Suspense } from "react";
import CategoryTableSkeleton from "@/features/dashboard/admin/categories/components/CategoryTableSkeleton";
import CategoryTable from "@/features/dashboard/admin/categories/components/CategoryTable";
import CreateCategoryActionWrapper from "@/features/dashboard/admin/categories/components/CreateCategoryActionWrapper";
import CategorySearch from "@/features/dashboard/admin/categories/components/CategorySearch";

type SearchParams = {
    search?: string;
};
type PageProps = {
    searchParams: Promise<SearchParams>;
};

const Page = async ({searchParams}: PageProps) => {

    const params = await searchParams;

    return (
        <div className="space-y-8 bg-bg-surface border-border-strong shadow-normal mt-8 w-full rounded-2xl p-8 md:border">
            <Suspense fallback={null}>
                <CreateCategoryActionWrapper />
            </Suspense>


            <CategorySearch/>

            <div className="border-border-strong overflow-hidden rounded-xl border">
                <Suspense fallback={<CategoryTableSkeleton />}>
                    <CategoryTable search={params.search}/>
                </Suspense>
            </div>
        </div>
    );
};

export default Page;
