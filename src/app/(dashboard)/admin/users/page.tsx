import { Suspense } from "react";
import UserHeroBoxWrapper from "@/features/dashboard/admin/users/components/UserHeroBoxWrapper";
import CreateCategoryActionWrapper from "@/features/dashboard/admin/categories/components/CreateCategoryActionWrapper";
import FilterUsers from "@/features/dashboard/admin/users/components/FilterUsers";
import UsersTable from "@/features/dashboard/admin/users/components/UsersTable";

const Page = () => {
    return (
        <div
            className="space-y-8 bg-bg-surface border-border-strong shadow-normal mt-8 w-full rounded-2xl p-8 md:border">
            <CreateCategoryActionWrapper/>

            <Suspense fallback={null}>
                <UserHeroBoxWrapper />
            </Suspense>

            <Suspense fallback={null}>
                <FilterUsers />
            </Suspense>

            <div className="border-border-strong overflow-hidden rounded-xl border">
                <UsersTable />
            </div>

        </div>
    );
};

export default Page;