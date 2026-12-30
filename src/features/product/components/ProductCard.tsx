import Image from "next/image";
import Link from "next/link";
import { Coffee, Gauge } from "lucide-react";
import { Product } from "@/features/dashboard/admin/products/types/poroduct.type";

type ProductCardProps = {
    product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
    const hasDiscount = product.discountPercent > 0;

    const discountPrice = hasDiscount
        ? product.price * (1 - product.discountPercent / 100)
        : product.price;

    const isAvailable = product.stock > 0;

    const roast = product.attributes.find(
        (item) => item.name.trim().includes("رست"),
    );

    const bitterness = product.attributes.find(
        (item) => item.name.trim().includes("تلخی"),
    );
    console.log(product);

        return (
        <div
            className={`bg-bg-surface flex-center shadow-normal relative min-w-0 flex-col overflow-hidden rounded-2xl p-3 md:p-5 `}
        >
            <Link href={`/products/${product.slug}`}>
                <Image
                    width={260}
                    height={260}
                    src={product.images[0]?.url || "/images/products/p1.png"}
                    alt={product.title}
                    className="rounded-xl select-none"
                />
            </Link>

            <div className="mt-2 md:mt-5">
                <h3 className="hover:text-primary text-sm font-medium transition-colors md:text-base">
                    <Link
                        className="line-clamp-2"
                        href={`/products/${product.slug}`}
                    >
                        {product.title}
                    </Link>
                </h3>
                <div
                    className="border-b-border-default mt-2 mb-3 flex flex-row items-center justify-center gap-x-1 gap-y-2 border-b pb-3 md:mt-4 md:mb-4 md:pb-4 2xl:gap-x-2 lg:mt-6">


                    {
                        roast && (
                            <span
                                className="bg-primary/10 text-primary shrink-0 gap-x-2 rounded-full px-3 py-1 md:py-2 text-[11px]! md:min-w-30 flex-center font-medium md:text-sm">
                                 <Coffee className="xs:hidden size-3.5 lg:size-3.5 xl:block xl:size-4" />
                                {roast.value}
                             </span>
                        )
                    }

                    {
                        bitterness && (
                            <span
                                className="bg-foreground/10 text-foreground shrink-0  gap-x-2 rounded-full px-3 py-1 md:py-2 md:min-w-30 flex-center text-[11px]! font-medium md:text-sm">
                                <Gauge
                                    className="xs:hidden size-3.5 lg:size-3.5 xl:block xl:size-4"
                                />
                                تلخی: {bitterness.value}
                            </span>
                        )
                    }


                </div>


                {
                    isAvailable ? (
                        <div className="flex-between xl:items-end ">
                            <div className="flex items-center gap-x-3 gap-y-1 xl:flex-col-reverse xl:gap-x-2">
                                <span className="text-md shrink-0 font-semibold text-teal-700 lg:text-xl dark:text-teal-600">
                                    {discountPrice.toLocaleString()}{" "}
                                    <span className="text-xs font-normal md:text-sm">
                                        تومان
                                    </span>
                                </span>

                                        {/*  Discount    */}
                                <span className="text-text-disabled shrink-0 text-xs line-through md:text-sm">
                                    {product.price.toLocaleString()}{" "}
                                        <span className="font-xs font-normal">تومان</span>
                                </span>
                            </div>
                            {isAvailable && (
                                <span
                                    className="bg-status-success-bg dark:bg-status-success-text/5 text-status-success-text hidden rounded-full px-2.5 py-1.5 text-sm xl:block">
                                    موجود در انبار
                                </span>
                            )}
                        </div>
                    ) : (
                        <span className="text-status-error-text block mx-auto text-center">
                        فعلا موجود نیست
                        </span>
                    )
                }
            </div>

            {hasDiscount && isAvailable && (
                <span
                    className="bg-status-success-text/10 text-status-success-text absolute select-none top-3 right-3 rounded-full px-4 py-1.5 text-xs">
                    {product.discountPercent}% تخفیف
                </span>
            )}
        </div>
    );
};

export default ProductCard;
