import DashboardHeaderSection from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";
import { ChevronLeftIcon } from "lucide-react";
import { getActiveCategories } from "@/features/dashboard/admin/categories/data/category";
import { connection } from "next/server";
import { Suspense } from "react";
import UpdateProductForm from "@/features/dashboard/admin/products/components/UpdateProductForm";
import { getProductById } from "@/features/dashboard/admin/products/data/product";


interface PageProps {
    params: Promise<{
        productId: string;
    }>;
}

const Page = async ({params}: PageProps) => {
    await connection();

    const { productId } = await params;

    const product = await getProductById(productId)

    const categories = await getActiveCategories();

    return (
        <div className="space-y-8 bg-bg-surface border-border-strong shadow-normal mt-8 w-full rounded-2xl p-8 md:border">
            <DashboardHeaderSection
                title="ویرایش محصول"
                desc="به‌روزرسانی اطلاعات، قیمت، موجودی و تصاویر محصول"
                link="بازگشت به لیست محصولات"
                linkIcon={ChevronLeftIcon}
                linkClassName="text-foreground! hover:bg-foreground/10!"
                href="/admin/products"
            />

            <div className="">
                <Suspense fallback={null}>
                    <UpdateProductForm product={product} productId={productId} categories={categories} />
                </Suspense>
            </div>
        </div>
    );
};

export default Page;
