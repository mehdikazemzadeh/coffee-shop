import Image from "next/image";
import Link from "next/link";


type ProductCardProps = {}

const ProductCard = ({}: ProductCardProps) => {
    return (
        <div className="bg-bg-surface flex-center relative w-85 flex-col rounded-xl p-5">
            <Link href="/">
                <Image
                    width={260}
                    height={260}
                    src="/images/products/p1.png"
                    alt="Product Card"
                />
            </Link>

            <div className="mt-5">
                <h3 className="hover:text-primary font-medium transition-colors line-clamp-2">
                    <Link href="/">
                        قهوه ترک بن مانو مقدار 250 گرم خط دوم اسم طولانی
                    </Link>
                </h3>

                <div className="border-b-border-default mt-4 mb-4 flex items-center justify-between gap-x-2 border-b pb-4">
                    <div className="dark:bg-primary/20 flex w-full flex-col items-start gap-y-1 rounded-lg bg-orange-500/10 px-2 py-2">
                        <span className="text-xs">درجه رست</span>
                        <span className="text-sm font-medium">متوسط</span>
                    </div>
                    <div className="dark:bg-primary/20 flex w-full flex-col items-start gap-y-1 rounded-lg bg-orange-500/10 px-2 py-2">
                        <span className="text-xs">طعم یادها</span>
                        <span className="text-sm font-medium">شکلات,فندق</span>
                    </div>
                    <div className="dark:bg-primary/20 flex w-full flex-col items-start gap-y-1 rounded-lg bg-orange-500/10 px-2 py-2">
                        <span className="text-xs">میزان تلخی</span>
                        <span className="text-sm font-medium">3 از 10</span>
                    </div>
                </div>

                <div className="flex-between">
                    <div className="flex items-center gap-x-2">
                        <span className="text-xl font-semibold text-teal-700 dark:text-teal-600">
                            175,000{" "}
                            <span className="text-sm font-normal">تومان</span>
                        </span>

                        {/*  Discount    */}
                        {/*<span className="text-text-disabled text-sm line-through">*/}
                        {/*    175,000{" "}*/}
                        {/*    <span className="font-xs font-normal">تومان</span>*/}
                        {/*</span>*/}
                    </div>
                    <span className="bg-status-success-bg text-status-success-text rounded-full px-2.5 py-1.5 text-sm">
                        موجود در انبار
                    </span>
                </div>

                {/*<span className="text-status-error-text text-center mx-auto">فعلا موجود نیست</span>*/}
            </div>

            {/*<span className="bg-status-success-text/10 text-status-success-text absolute top-6 right-6 rounded-full px-4 py-1 text-sm">*/}
            {/*    12% تخفیف*/}
            {/*</span>*/}
        </div>
    );
};

export default ProductCard;