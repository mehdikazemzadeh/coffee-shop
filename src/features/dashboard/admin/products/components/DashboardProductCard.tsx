import Image from "next/image";
import Link from "next/link";
import { Archive, CircleCheck, Eye, FileEdit, Globe, PackageX, PencilIcon, TrashIcon } from "lucide-react";
import { Product } from "@/features/dashboard/admin/products/types/poroduct.type";

type DashboardProductCardProps = {
    product: Product;
}

const DashboardProductCard = ({ product }: DashboardProductCardProps) => {

    const hasDiscount = product.discountPercent > 0;

    const discountPrice = hasDiscount
        ? product.price * (1 - product.discountPercent / 100)
        : product.price;

    const isAvailable = product.stock > 0;

    const status = product.status;


    return (
        <div className="rounded-xl text-foreground  border border-border-strong p-2 shadow-normal" dir="rtl">

            <div className="relative flex-center">

                <Image
                    width={200}
                    height={200}
                    src={product.images[0]?.url || "/images/products/p1.png"}
                    alt={product.title}
                    className="rounded-xl select-none"
                />

                {

                    !isAvailable ? (
                        <span
                            className="absolute select-none flex items-center gap-x-2 top-1 right-1 rounded-full px-2 py-1.5 text-xs bg-red-500/10 text-red-500 line-clamp-1">
                            <PackageX size={18} />
                            ناموجود
                        </span>
                    ) : status === "published" ? (
                        <span
                            className="absolute select-none flex items-center gap-x-2 top-1 right-1 rounded-full px-2 py-1.5 text-xs bg-emerald-500/10 text-emerald-500 line-clamp-1">
                            <Globe size={18} />
                            منتشر شده
                        </span>
                    ) : status === "draft" ? (
                        <span
                            className="absolute select-none flex items-center gap-x-2 top-1 right-1 rounded-full px-2 py-1.5 text-xs bg-zinc-500/10 text-zinc-600 line-clamp-1">
                            <FileEdit size={18} />
                            پیش نویس
                        </span>
                    ) : (
                        <span
                            className="absolute select-none flex items-center gap-x-2 top-1 right-1 rounded-full px-2 py-1.5 text-xs bg-amber-500/10 text-amber-500 line-clamp-1">
                            <Archive size={18} />
                            آرشیو شده
                        </span>
                    )

                }


            </div>

            <div className="px-2 py-1 flex  flex-col items-start gap-3 mt-2">
                <h2 className="font-medium line-clamp-1">{product.title}</h2>

                <span className="flex items-center gap-x-2 text-sm text-foreground/80 line-clamp-1">

                     {product.subcategory?.label ?? product.category?.label ?? "بدون دسته بندی" }


                </span>
                <div className="flex flex-col-reverse md:flex-row items-center gap-x-3 gap-1.5 xl:justify-between">
                        <span className="text-md shrink-0 font-semibold text-teal-700 lg:text-xl dark:text-teal-600">
                            {discountPrice.toLocaleString()}{" "}
                            <span className="text-xs font-normal md:text-sm">
                                تومان
                            </span>
                        </span>

                    {/*  Discount    */}

                    {
                        hasDiscount && (
                            <span className="text-text-disabled shrink-0 text-xs line-through md:text-sm">
                            {product.price.toLocaleString()}{" "}
                                <span className="font-xs font-normal">تومان</span>
                        </span>
                        )
                    }

                </div>

                <div className="flex items-center justify-between w-full gap-x-2.5 mt-2">

                    <Link
                        className="px-2 py-2.5 w-full flex-center rounded-lg border border-border-default bg-black/5 hover:bg-blue-500/10 hover:text-blue-500 active:scale-96 transition-colors"
                        href={`/admin/products/${product.id}`}>
                        <Eye size={20} />
                    </Link>

                    <Link
                        className="px-2 py-2.5 w-full flex-center rounded-lg border border-border-default bg-black/5 hover:bg-primary/10 hover:text-primary active:scale-96 transition-colors"
                        href={`/admin/products/edit/${product.id}`}>
                        <PencilIcon size={20} />
                    </Link>


                    <button
                        className="px-2 py-2.5 w-full flex-center rounded-lg border border-border-default bg-black/5 hover:bg-red-500/10 hover:text-red-500 active:scale-96 transition-colors">
                        <TrashIcon size={20} />
                    </button>


                </div>

            </div>

        </div>
    );
};

export default DashboardProductCard;