import { getProductById } from "@/features/dashboard/admin/products/data/product";
import { connection } from "next/server";
import DashboardHeaderSection from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";
import { Archive, ChevronLeftIcon, FileEdit, Globe, PackageX, Star } from "lucide-react";
import ProductTabs from "@/features/dashboard/admin/products/components/ProductTabs";
import Image from "next/image";
import DashboardProductImageGallery from "@/features/dashboard/admin/products/components/DashboardProductImageGallery";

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

    const hasDiscount = product.discountPercent > 0;

    const discountPrice = hasDiscount ? product.price * (1 - product.discountPercent /100) : product.price;

    const isAvailable = product.stock > 0;

    const status = product.status;

    return (
        <div className="bg-bg-surface border-border-strong shadow-normal mt-8 w-full rounded-2xl p-8 md:border">

            <DashboardHeaderSection
                title="جزئیات محصول"
                desc="مشاهده اطلاعات و جزئیات محصول"
                link="بازگشت به لیست محصولات"
                linkIcon={ChevronLeftIcon}
                linkClassName="text-foreground! hover:bg-foreground/10!"
                href="/admin/products"
            />


            <div className="grid gap-4 md:grid-cols-5 text-foreground">

                <div className="border-border-strong top-3 space-y-4 rounded-xl border p-5 md:sticky md:col-span-3 h-fit">

                    <h2 className="text-lg font-medium line-clamp-1">{product.title}</h2>

                    <p className="text-sm leading-6 line-clamp-3">{product.shortDescription}</p>

                    <div className="mx-auto flex flex-col text-center md:py-2 mt-6 md:my-4 border-y border-y-border-default">
                        <div className="w-full grid grid-cols-2 md:grid-cols-3">

                            <div className="flex flex-col gap-2.5 py-5 border-b border-border-default border-l">
                                <span className="font-medium text-sm text-foreground/80 select-none">
                                    قیمت اصلی
                                </span>
                                <span className={`font-medium ${hasDiscount && "line-through text-foreground/70"}`}>{product.price.toLocaleString()}</span>
                            </div>

                            <div
                                className="flex flex-col gap-2.5 py-5 border-b border-b-border-default md:border-l md:border-l-border-default">
                                <span className="font-medium text-sm text-foreground/80 select-none">
                                    قیمت تخفیف خورده
                                </span>
                                <span className="font-medium text-primary">{hasDiscount ? discountPrice.toLocaleString() : "بدون تخفیف"}</span>
                            </div>

                            <div
                                className="flex flex-col gap-2.5 py-5 border-b border-b-border-default border-border-default border-l md:border-l-transparent">
                                <span className="font-medium text-sm text-foreground/80 select-none">
                                    موجودی انبار
                                </span>
                                <span className="font-medium text-green-600">{product.stock}{" "} عدد</span>
                            </div>

                            <div
                                className="flex flex-col gap-2.5 py-5 text-sm border-b border-b-border-default md:border-b-transparent md:border-l md:border-l-border-default">
                                <span className="font-medium  text-foreground/80 select-none">
                                    دسته بندی
                                </span>
                                <span className="font-medium ">{product.category.label || "بدون دسته بندی"}</span>
                            </div>

                            <div className="flex flex-col gap-2.5 py-5 text-sm border-l border-l-border-default">
                                <span className="font-medium  text-foreground/80 select-none">
                                    زیردسته
                                </span>
                                <span className="font-medium ">{product.subcategory?.label || "بدون زیردسته"}</span>
                            </div>

                            <div className="flex flex-col gap-2.5 py-5 text-sm">
                                <span className="font-medium  text-foreground/80 select-none">
                                    شناسه محصول
                                </span>
                                <span className="font-medium">{product.sku}</span>
                            </div>

                        </div>
                    </div>



                    <ProductTabs product={product} />

                </div>

                <div className="flex flex-col w-full md:col-span-2 gap-y-4">

                   <DashboardProductImageGallery product={product}/>

                    <div className="border-border-strong space-y-2 rounded-xl border p-5 md:sticky top-3">

                        <h3 className="font-bold pb-3 border-b border-b-border-default select-none">اطلاعات تکمیلی</h3>

                        <div className="divide-y *:py-3 divide-border-subtle">

                            <div className="flex-between text-sm">
                                <span className="select-none">برند</span>
                                <span className={`font-medium ${product.brand ? "text-indigo-400" : "text-slate-400"}`}>{product.brand ? product.brand : "متفرقه"}</span>
                            </div>

                            <div className="flex-between text-sm">
                                <span className="select-none">تاریخ افزودن</span>
                                <time className="font-medium" dir="ltr">{new Date(product.createdAt).toLocaleString("fa-IR").replace(",", " - ") }</time>
                            </div>

                            <div className="flex-between text-sm">
                                <span className="select-none">آخرین ویرایش</span>
                                <time className="font-medium" dir="ltr">{new Date(product.updatedAt).toLocaleString("fa-IR").replace(",", " - ") }</time>
                            </div>

                            {
                                status === "published" && (
                                    <div className="flex-between text-sm">
                                        <span className="select-none">تاریخ منتشرشدن</span>
                                        <time className="font-medium" dir="ltr">{new Date(product.publishedAt ?? "").toLocaleString("fa-IR").replace(",", " - ") }</time>
                                    </div>
                                )
                            }

                            <div className="flex-between text-sm">
                                <span className="select-none">وضعیت انتشار</span>
                                <span className={`font-medium ${status === "published" ? "text-blue-500" : status === "draft" ? "text-slate-400"  : "text-amber-500"}`}>{status === "published" ? "منتشرشده" : status === "draft" ? "پیش نویس"  : "ارشیو"}</span>
                            </div>

                            <div className="flex-between text-sm pb-0!">
                                <span className="select-none">قابل سفارش</span>
                                <span className={`font-medium ${status === "published" ? "text-green-500" : "text-red-500"}`}>{status === "published" ? "بله" : "خیر"}</span>
                            </div>
                        </div>



                    </div>
                </div>



            </div>


        </div>
    );
};

export default Page;