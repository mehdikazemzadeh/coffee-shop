import Link from "next/link";
import { ChevronLeftIcon } from "lucide-react";
import Image from "next/image";

const CartDropdown = () => {
    return (
        <div className="opacity-0 invisible duration-200 group-hover:opacity-100 group-hover:visible transition-all bg-bg-surface border-border-strong absolute top-full left-0 mt-3 w-100 rounded-2xl border py-5 pr-5 pl-3">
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
            <div className="border-b-border-default mb-5 max-h-80 custom-scroll divide-y divide-border-subtle overflow-y-auto border-b pb-5 pl-2">
                <div className="flex items-start gap-x-2.5 py-4">
                    <Image
                        width={120}
                        height={120}
                        src="/images/products/p1.png"
                        alt="Product Image"
                    />

                    <div className="flex flex-col gap-y-6">
                        <h3 className="line-clamp-2 font-medium text-sm">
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
                <div className="flex items-start gap-x-2.5 py-4">
                    <Image
                        width={120}
                        height={120}
                        src="/images/products/p1.png"
                        alt="Product Image"
                    />

                    <div className="flex flex-col gap-y-6">
                        <h3 className="line-clamp-2 font-medium text-sm">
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
                <div className="flex items-start gap-x-2.5 py-4">
                    <Image
                        width={120}
                        height={120}
                        src="/images/products/p1.png"
                        alt="Product Image"
                    />

                    <div className="flex flex-col gap-y-6">
                        <h3 className="line-clamp-2 font-medium text-sm">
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