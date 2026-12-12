import Input from "@/components/ui/Input";
import { SearchIcon } from "lucide-react";
import DashboardHeaderAction from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderAction";
import CreateCategoryForm from "@/features/dashboard/admin/categories/components/CreateCategoryForm";
import Table from "@/components/common/table/Table";
import TableHeader from "@/components/common/table/TableHeader";
import TableRow from "@/components/common/table/TableRow";
import TableHead from "@/components/common/table/TableHead";
import { Suspense } from "react";
import CategoryTableSkeleton from "@/features/dashboard/admin/categories/components/CategoryTableSkeleton";
import CategoryTable from "@/features/dashboard/admin/categories/components/CategoryTable";

const Page = () => {




    return (
        <div className="space-y-8">
            <DashboardHeaderAction
                showHeaderSection
                buttonTitle="ایجاد دسته بندی"
                desc="دسته‌بندی‌های فروشگاه را ایجاد، ویرایش و سازمان‌دهی کنید."
                title="مدیریت دسته بندی ها"
                dialogTitle="ایجاد دسته بندی جدید"
            >
                <CreateCategoryForm />
            </DashboardHeaderAction>

            <Input
                className="h-13!"
                icon={<SearchIcon />}
                placeHolder="جستجو در دسته بندی ها ..."
                name="search"
            />

            <div className="border-border-strong overflow-hidden rounded-xl border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>نام دسته‌بندی</TableHead>
                            <TableHead>اسلاگ</TableHead>
                            <TableHead>تعداد محصولات</TableHead>
                            <TableHead>وضعیت</TableHead>
                            <TableHead className="w-50">عملیات</TableHead>
                        </TableRow>
                    </TableHeader>

                    <Suspense fallback={<CategoryTableSkeleton/>}>

                        <CategoryTable/>

                    </Suspense>


                </Table>
            </div>
        </div>
    );
};

export default Page;
