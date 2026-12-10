import { ShoppingBasket } from "lucide-react";

const Page = () => {
    return (
        <>

            <div
                className="flex flex-col text-foreground items-center text-center  gap-5 py-5 sm:py-15 px-4 border border-border-default transition-colors hover:border-border-strong select-none rounded-2xl">

                <ShoppingBasket size={40} strokeWidth={1.3} />
                <div className="flex flex-col gap-2 items-center text-center"><span
                    className="text-xs sm:text-sm font-bold">سبد خرید شما خالی است.</span><p
                    className="text-xs font-regular text-text-disabled mt-2 max-w-80 sm:max-w-95">لطفاً دوره‌های موردنظر خود را انتخاب و به سبد اضافه کنید.</p>
                </div>
            </div>

        </>
    );
};

export default Page;