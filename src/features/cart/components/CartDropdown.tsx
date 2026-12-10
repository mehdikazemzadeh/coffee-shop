import Link from "next/link";
import { ChevronLeftIcon } from "lucide-react";
import Image from "next/image";

const CartDropdown = () => {
    return (
        <div className="bg-bg-surface border-border-strong invisible text-foreground absolute top-full left-0 z-40 mt-3 w-100 rounded-2xl border py-5 pr-5 pl-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
            <div className="flex-between mb-5 text-xs font-medium">
                <span className="text-text-disabled">1 مورد</span>

                <Link
                    className="text-brand-copper-500 flex items-center"
                    href="/"
                >
                    مشاهده سبد خرید
                    <ChevronLeftIcon size={20} />
                </Link>
            </div>
            <div className="border-b-border-default custom-scroll divide-border-subtle mb-5 max-h-80 divide-y overflow-y-auto border-b pb-3 pl-2">
                <div className="flex items-start gap-x-2.5 py-2">
                    <Image
                        width={120}
                        height={120}
                        src="/images/products/p1.png"
                        alt="Product Image"
                    />

                    <div className="flex flex-col gap-y-6">
                        <h3 className="line-clamp-2 text-sm font-medium">
                            قهوه اسپرسو بن مانو مدل پریسکا 250 گرمی
                        </h3>

                        <div className="flex flex-col gap-y-1">
                            <span className="text-status-success-text text-xs font-medium">
                                14.500 تومان تخفیف
                            </span>

                            <span className="text-xl font-semibold">
                                175,000{" "}
                                <span className="text-xs font-normal">
                                    تومانءءء
                                </span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-between">
                <div className="flex flex-col gap-y-1">
                    <span className="text-text-disabled text-xs font-medium">
                        مبلغ قابل پرداخت
                    </span>
                    <span className="text-xl font-semibold">
                        175,000{" "}
                        <span className="text-xs font-normal">تومانءءء</span>
                    </span>
                </div>

                <Link
                    className="flex-center h-12 w-36 rounded-lg bg-emerald-600 px-3 text-white transition-colors hover:bg-emerald-700"
                    href="cart"
                >
                    ادامه خرید
                </Link>
            </div>
        </div>
    );
};

export default CartDropdown;
