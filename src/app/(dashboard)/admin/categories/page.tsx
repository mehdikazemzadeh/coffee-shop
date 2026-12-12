import DashboardHeaderSection from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";
import Input from "@/components/ui/Input";
import { SearchIcon } from "lucide-react";
import DashboardHeaderAction from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderAction";
import CreateCategoryForm from "@/features/dashboard/admin/categories/components/CreateCategoryForm";

const Page = () => {
    return (
        <div className="space-y-8">

           <DashboardHeaderAction buttonTitle="ایجاد دسته بندی" desc="دسته‌بندی‌های فروشگاه را ایجاد، ویرایش و سازمان‌دهی کنید." title="مدیریت دسته بندی ها" dialogTitle="ایجاد دسته بندی جدید">

               <CreateCategoryForm/>

           </DashboardHeaderAction>

            <Input className="h-13!" icon={<SearchIcon />} placeHolder="جستجو در دسته بندی ها ..." name="search" />


            <div className="w-full text-sm select-none rounded-lg flex-center py-16 text-foreground/60 border border-border-default hover:border-border-strong transition-colors">

                <h4>دسته بندی وجود ندارد</h4>

            </div>
        </div>
    );
};

export default Page;
