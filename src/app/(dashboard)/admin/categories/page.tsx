import Input from "@/components/ui/Input";
import { SearchIcon } from "lucide-react";

import { Suspense } from "react";
import CategoryTableSkeleton from "@/features/dashboard/admin/categories/components/CategoryTableSkeleton";
import CategoryTable from "@/features/dashboard/admin/categories/components/CategoryTable";
import CreateCategoryAction from "@/features/dashboard/admin/categories/components/CreateCategoryAction";

const Page = () => {
    return (
        <div className="space-y-8">

            <CreateCategoryAction />

            <Input
                className="h-13!"
                icon={<SearchIcon />}
                placeHolder="جستجو در دسته بندی ها ..."
                name="search"
            />

            <div className="border-border-strong overflow-hidden rounded-xl border">
                <Suspense fallback={<CategoryTableSkeleton />}>

                    <CategoryTable />

                </Suspense>
            </div>
        </div>
    );
};

export default Page;
