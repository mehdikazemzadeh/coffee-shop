import Image from "next/image";
import Link from "next/link";
import { Coffee, Gauge } from "lucide-react";

type ProductCardProps = {};

const ProductCard = ({}: ProductCardProps) => {
    return (
        <div className="bg-bg-surface flex-center shadow-normal relative min-w-0 flex-col overflow-hidden rounded-2xl p-3 md:p-5">
            <Link href="/">
                <Image
                    width={260}
                    height={260}
                    src="/images/products/p1.png"
                    alt="Product Card"
                    className="rounded-xl"
                />
            </Link>

            <div className="mt-2 md:mt-5">
                <h3 className="hover:text-primary text-sm font-medium transition-colors md:text-base">
                    <Link className="line-clamp-2" href="/">
                        قهوه ترک بن مانو مقدار 250 گرم خط دوم اسم طولانی
                    </Link>
                </h3>

                <div className="border-b-border-default mt-2 mb-3 flex flex-row items-center justify-center gap-x-1 gap-y-2 border-b pb-3 md:mt-4 md:mb-4 md:pb-4 2xl:gap-x-2">
                    <span className="bg-primary/10 text-primary flex shrink-0 items-center gap-x-2 rounded-full px-3 py-1.5 text-xs font-medium md:text-sm">
                        <Coffee className="xs:hidden size-3.5 lg:size-3.5 xl:block xl:size-4.5" />
                        رست متوسط
                    </span>
                    <span className="bg-foreground/10 text-foreground flex shrink-0 items-center gap-x-2 rounded-full px-3 py-1.5 text-xs font-medium md:text-sm">
                        <Gauge
                            className="xs:hidden size-3.5 lg:size-3.5 xl:block xl:size-4.5"
                            size={18}
                        />
                        تلخی: ۳ از ۱۰
                    </span>
                </div>

                <div className="flex-between xl:items-end">
                    <div className="flex items-center gap-x-3 gap-y-1 xl:flex-col-reverse xl:gap-x-2">
                        <span className="text-md shrink-0 font-semibold text-teal-700 lg:text-xl dark:text-teal-600">
                            175,000{" "}
                            <span className="text-xs font-normal md:text-sm">
                                تومان
                            </span>
                        </span>

                        {/*  Discount    */}
                        <span className="text-text-disabled shrink-0 text-xs line-through md:text-sm">
                            175,000{" "}
                            <span className="font-xs font-normal">تومان</span>
                        </span>
                    </div>
                    <span className="bg-status-success-bg text-status-success-text hidden rounded-full px-2.5 py-1.5 text-sm xl:block">
                        موجود در انبار
                    </span>
                </div>

                {/*<span className="text-status-error-text text-center mx-auto">فعلا موجود نیست</span>*/}
            </div>

            {/*<span className="bg-status-success-text/10 text-status-success-text absolute top-6 left-6 rounded-full px-4 py-1 text-sm">*/}
            {/*    12% تخفیف*/}
            {/*</span>*/}
        </div>
    );
};

export default ProductCard;
