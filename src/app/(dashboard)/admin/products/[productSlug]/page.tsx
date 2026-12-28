import { getProductById } from "@/features/dashboard/admin/products/data/product";
import { connection } from "next/server";
import DashboardHeaderSection from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";
import { ChevronLeftIcon, Star } from "lucide-react";
import ProductTabs from "@/features/dashboard/admin/products/components/ProductTabs";
import Image from "next/image";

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
        <>
            <DashboardHeaderSection
                title="جزئیات محصول"
                desc="مشاهده اطلاعات و جزئیات محصول"
                link="بازگشت به لیست محصولات"
                linkIcon={ChevronLeftIcon}
                linkClassName="text-foreground! hover:bg-foreground/10!"
                href="/admin/products"
            />


            <div className="grid gap-4 md:grid-cols-5 text-foreground">

                <div className="order-2 md:order-1 border-border-strong top-3 space-y-4 rounded-xl border p-5 md:sticky md:col-span-3">

                    <h2 className="text-lg font-medium line-clamp-1">{product.title}</h2>

                    <p className="text-sm leading-6 line-clamp-3">{product.shortDescription}</p>

                    <div className="mx-auto flex flex-col text-center md:py-2 mt-6 md:my-4 border-y border-y-border-default">

                        <div className="w-full grid grid-cols-2 md:grid-cols-3">

                            <div className="flex flex-col gap-2.5 py-5 border-b border-border-default border-l">
                                <span className="font-medium text-sm text-foreground/80">
                                    قیمت اصلی
                                </span>
                                <span className={`font-medium ${hasDiscount && "line-through text-foreground/70"}`}>{product.price.toLocaleString()}</span>
                            </div>

                            <div
                                className="flex flex-col gap-2.5 py-5 border-b border-b-border-default md:border-l md:border-l-border-default">
                                <span className="font-medium text-sm text-foreground/80">
                                    قیمت تخفیف خورده
                                </span>
                                <span className="font-medium text-primary">{hasDiscount ? discountPrice.toLocaleString() : "بدون تخفیف"}</span>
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



                    <ProductTabs product={product} />

                </div>

                    <div className="order-1 md:order-2 border-border-strong top-3 space-y-3 rounded-xl border p-3 md:sticky md:col-span-2 h-fit">

                        <div className="rounded-lg size-full h-80 border border-border-default flex-center">
                            <Image className="object-cover" width={300} height={300} src={product.images[0].url} alt={product.title}/>
                        </div>
                        <div className="flex items-center justify-between">
                            {
                                product.images.map((productImage, index) => (
                                    <Image key={productImage.fileId || index} width={80} height={80} src={productImage.url} alt={`${product.title} - تصویر ${index + 1}`} className="rounded-lg cursor-pointer size-20 border border-border-default object-cover"/>
                                ))
                            }
                        </div>

                    </div>

                    <div className="order-3 md:col-start-4 border-border-strong space-y-5 rounded-xl border p-5 md:col-span-2 md:sticky top-3">

                    </div>



            </div>


        </>
    );
};

export default Page;