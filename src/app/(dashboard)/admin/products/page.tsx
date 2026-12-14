import Input from "@/components/ui/Input";
import { SearchIcon } from "lucide-react";
import DashboardHeaderSection from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";


const Page = () => {
    return (
        <div className="space-y-8">
            <DashboardHeaderSection title="مدیریت محصولات" desc="مشاهده، جست‌وجو و مدیریت محصولات فروشگاه" link="افزودن محصول جدید" href="/admin/products/create"/>

            <Input
                className="h-13!"
                icon={<SearchIcon />}
                placeHolder="جستجو در دسته بندی ها ..."
                name="search"
            />

            <div className="border-border-strong overflow-hidden rounded-xl border">

            </div>
        </div>
    );
};

export default Page;