import DashboardHeaderSection from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";
import { ChevronLeftIcon } from "lucide-react";
import CreateProductForm from "@/features/dashboard/admin/products/components/CreateProductForm";
import { getActiveCategories } from "@/features/dashboard/admin/categories/data/category";
import { connection } from "next/server";
import { Suspense } from "react";

const Page = async () => {
    await connection();

    const categories = await getActiveCategories();

    return (
        <div className="space-y-8 bg-bg-surface border-border-strong shadow-normal mt-8 w-full rounded-2xl p-8 md:border">
            <DashboardHeaderSection
                title="افزودن محصول جدید"
                desc="ثبت محصول جدید و وارد کردن اطلاعات، قیمت و تصاویر آن"
                link="بازگشت به لیست محصولات"
                linkIcon={ChevronLeftIcon}
                linkClassName="text-foreground! hover:bg-foreground/10!"
                href="/admin/products"
            />

            <div>
                <Suspense fallback={null}>
                    <CreateProductForm categories={categories} />
                </Suspense>
            </div>
        </div>
    );
};

export default Page;
