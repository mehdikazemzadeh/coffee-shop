import DashboardHeaderSection from "@/components/dashboard/common/DashboardHeaderSection";
import Input from "@/components/ui/Input";
import { SearchIcon } from "lucide-react";

const Page = () => {
    return (<div>

        <DashboardHeaderSection button="ایجاد دسته بندی"
                                desc="دسته‌بندی‌های فروشگاه را ایجاد، ویرایش و سازمان‌دهی کنید."
                                title="مدیریت دسته بندی ها" />

        <Input className="h-13!" icon={<SearchIcon/>} placeHolder="جستجو در دسته بندی ها ..." name="search"/>

    </div>);
};

export default Page;
