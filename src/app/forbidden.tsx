import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";

const Forbidden = () => {
    return (
        <main
            dir="rtl"
            className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 py-16"
        >
            {/* Background Decorations */}
            <div className="border-brand-copper-700/10 pointer-events-none absolute -top-32 -right-32 -z-10 size-80 rounded-full border" />
            <div className="border-brand-copper-700/10 pointer-events-none absolute -bottom-40 -left-32 -z-10 size-96 rounded-full border" />

            <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">
                {/* Lock Icon */}
                <div className="border-brand-copper-700/15 bg-primary/10 text-brand-copper-700 shadow-normal mb-7 flex size-16 items-center justify-center rounded-2xl border">
                    <LockKeyhole size={30} strokeWidth={1.7} />
                </div>

                {/* Error Code */}
                <div className="relative">
                    <span className="font-display text-brand-copper-700/15 text-[clamp(8rem,25vw,13rem)] leading-[0.85] font-bold tracking-tight select-none">
                        403
                    </span>

                    <span className="font-display text-foreground absolute inset-0 flex items-center justify-center text-[clamp(7rem,22vw,11rem)] leading-none font-bold tracking-tight">
                        403
                    </span>
                </div>

                {/* Content */}
                <div className="mt-8 space-y-4">
                    <h1 className="font-display text-foreground text-2xl font-bold sm:text-3xl">
                        اجازه دسترسی ندارید!
                    </h1>

                    <p className="text-muted-foreground mx-auto max-w-md text-sm leading-8 sm:text-base">
                        متأسفانه شما مجوز مشاهده این صفحه را ندارید. ممکن است
                        برای دسترسی به این بخش نیاز به ورود به حساب کاربری یا
                        داشتن سطح دسترسی مشخصی داشته باشید.
                    </p>
                </div>

                {/* Action */}
                <Link
                    href="/"
                    replace
                    className="bg-primary text-primary-foreground hover:bg-action-primary-hover mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold shadow-sm transition-all hover:shadow-md active:scale-[0.98]"
                >
                    <ArrowRight size={18} />
                    بازگشت به صفحه اصلی
                </Link>

                {/* Footer Note */}
                <span className="text-muted-foreground/70 mt-8 text-xs">
                    این بخش فعلاً مخصوص اعضای مجاز کافه ماست!
                </span>
            </div>
        </main>
    );
};

export default Forbidden;
