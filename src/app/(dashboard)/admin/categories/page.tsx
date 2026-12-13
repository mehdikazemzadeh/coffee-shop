import Input from "@/components/ui/Input";
import { SearchIcon } from "lucide-react";

import { Suspense } from "react";
import CategoryTableSkeleton from "@/features/dashboard/admin/categories/components/CategoryTableSkeleton";
import CategoryTable from "@/features/dashboard/admin/categories/components/CategoryTable";
import CategoryActionWrapper from "@/features/dashboard/admin/categories/components/CategoryActionWrapper";

const Page = () => {
    return (
        <div className="space-y-8">


            <Suspense fallback={null}>
                <CategoryActionWrapper />
            </Suspense>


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
