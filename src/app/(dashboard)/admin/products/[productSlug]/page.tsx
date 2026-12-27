import { getProductById } from "@/features/dashboard/admin/products/data/product";
import { connection } from "next/server";
import DashboardHeaderSection from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";
import { ChevronLeftIcon, Star } from "lucide-react";

interface PageProps {
    params: Promise<
        {
            productSlug: string;
        }
    >;
}

const Page = async ({ params }: PageProps) => {

    await connection();

    const { productSlug } = await params;

    const product = await getProductById(productSlug);

    return (
        <>
            <DashboardHeaderSection
                title="جزئیات محصول"
                desc="مشاهده اطلاعات و جزئیات محصول"
                link="بازگشت به لیست محصولات"
                linkIcon={ChevronLeftIcon}
                linkClassName="text-foreground! hover:bg-foreground/10!"
                href="/admin/products"
            />


            <div className="grid gap-4 md:grid-cols-5">

                <div className="border-border-strong top-3 space-y-4 rounded-xl border p-5 md:sticky md:col-span-3">

                    <h2 className="text-lg font-medium line-clamp-1">{product.title}</h2>

                    <p className="text-sm leading-6 line-clamp-3">{product.shortDescription}</p>

                    <div className="mx-auto flex flex-col text-center md:py-2 mt-6 md:my-4 border-y border-y-border-default">

                        <div className="w-full grid grid-cols-2 md:grid-cols-3">

                            <div className="flex flex-col gap-2.5 py-5 border-b border-border-default border-l">
                                <span className="font-medium text-sm text-foreground/80">
                                    قیمت اصلی
                                </span>
                                <span className="font-medium">{product.price.toLocaleString()}</span>
                            </div>

                            <div
                                className="flex flex-col gap-2.5 py-5 border-b border-b-border-default md:border-l md:border-l-border-default">
                                <span className="font-medium text-sm text-foreground/80">
                                    قیمت تخفیف خورده
                                </span>
                                <span className="font-medium text-primary">{product.price.toLocaleString()}</span>
                            </div>

                            <div
                                className="flex flex-col gap-2.5 py-5 border-b border-b-border-default border-border-default border-l md:border-l-transparent">
                                <span className="font-medium text-sm text-foreground/80">
                                    موجودی انبار
                                </span>
                                <span className="font-medium text-green-600">{product.stock}{" "} عدد</span>
                            </div>

                            <div
                                className="flex flex-col gap-2.5 py-5 text-sm border-b border-b-border-default md:border-b-transparent md:border-l md:border-l-border-default">
                                <span className="font-medium  text-foreground/80">
                                    دسته بندی
                                </span>
                                <span className="font-medium ">{product.category.label || "بدون دسته بندی"}</span>
                            </div>

                            <div className="flex flex-col gap-2.5 py-5 text-sm border-l border-l-border-default">
                                <span className="font-medium  text-foreground/80">
                                    زیردسته
                                </span>
                                <span className="font-medium ">{product.subcategory?.label || "بدون زیردسته"}</span>
                            </div>

                            <div className="flex flex-col gap-2.5 py-5 text-sm">
                                <span className="font-medium  text-foreground/80">
                                    شناسه محصول
                                </span>
                                <span className="font-medium">{product.sku}</span>
                            </div>

                        </div>
                    </div>


                    <div className="mt-10 flex flex-col gap-1.5">


                        <div className="flex items-center justify-between  gap-x-2.5 ">

                            <button
                                className="px-3 py-2 rounded-lg border border-primary bg-primary/10 text-primary text-sm transition-colors flex-center gap-x-2">

                                <Star size={16} />

                                جزئیات محصول

                            </button>

                            <button
                                className="px-3 py-2 rounded-lg flex-1 border border-border-default hover:bg-border-subtle transition-colors text-sm flex-center gap-x-2">

                                <Star size={16} />

                                ویژگی ها

                            </button>

                            <button
                                className="px-3 py-2 rounded-lg flex-1  border border-border-default hover:bg-border-subtle transition-colors text-sm flex-center gap-x-2">

                                <Star size={16} />

                                نظرات

                            </button>

                            <button
                                className="px-3 py-2 rounded-lg  border border-border-default hover:bg-border-subtle transition-colors text-sm flex-center gap-x-2">

                                <Star size={16} />

                                تاریخچه تغییرات

                            </button>

                        </div>

                        <div className="border border-border-default rounded-lg px-4 py-3 text-sm">

                            <h3 className="font-bold mb-3">توضیحات محصول</h3>
                            <p className="text-sm leading-6.5">

                                {product.description}
                            </p>

                        </div>

                    </div>

                </div>

                <div className="border-border-strong top-3 space-y-5 rounded-xl border p-5 md:sticky md:col-span-2">

                </div>

            </div>


        </>
    );
};

export default Page;