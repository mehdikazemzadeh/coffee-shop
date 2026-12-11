import type { Metadata } from 'next';
import { ShoppingBasket } from "lucide-react";


export const metadata: Metadata =  {
    title: "سبد خرید",
    description: "سبد خرید شما در گلدن کافی",
    robots: {
        index: false,
        follow: false,
    }
}

const Page = () => {
    return (
        <>
            <div className="text-foreground border-border-default hover:border-border-strong flex flex-col items-center gap-5 rounded-2xl border px-4 py-5 text-center transition-colors select-none sm:py-15">
                <ShoppingBasket size={40} strokeWidth={1.3} />
                <div className="flex flex-col items-center gap-2 text-center">
                    <span className="text-xs font-bold sm:text-sm">
                        سبد خرید شما خالی است.
                    </span>
                    <p className="font-regular text-text-disabled mt-2 max-w-80 text-xs sm:max-w-95">
                        لطفاً دوره‌های موردنظر خود را انتخاب و به سبد اضافه کنید.
                    </p>
                </div>
            </div>
        </>
    );
};

export default Page;
