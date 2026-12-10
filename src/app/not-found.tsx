import Link from "next/link";
import { ArrowRight, Coffee } from "lucide-react";

const NotFound = () => {
    return (
        <main
            dir="rtl"
            className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 py-16"
        >
            {/* Background Decorations */}
            <div className="pointer-events-none absolute -right-32 -top-32 -z-10 size-80 rounded-full border border-brand-copper-700/10" />
            <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 size-96 rounded-full border border-brand-copper-700/10" />

            <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">
                {/* Coffee Icon */}
                <div className="mb-7 flex size-16 items-center justify-center rounded-2xl border border-brand-copper-700/15 bg-primary/10 text-brand-copper-700 shadow-normal">
                    <Coffee size={30} strokeWidth={1.7} />
                </div>

                {/* Error Code */}
                <div className="relative">
                    <span className="font-display text-[clamp(8rem,25vw,13rem)] leading-[0.85] font-bold tracking-tight text-brand-copper-700/15 select-none">
                        404
                    </span>

                    <span className="absolute inset-0 flex items-center justify-center font-display text-[clamp(7rem,22vw,11rem)] leading-none font-bold tracking-tight text-foreground">
                        404
                    </span>
                </div>

                {/* Content */}
                <div className="mt-8 space-y-4">
                    <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                        این صفحه پیدا نشد!
                    </h1>

                    <p className="mx-auto max-w-md text-sm leading-8 text-muted-foreground sm:text-base">
                        به نظر می‌رسد آدرس موردنظر شما وجود ندارد یا به صفحه
                        دیگری منتقل شده است. نگران نباشید، هنوز کلی قهوه
                        خوش‌عطر منتظر شماست!
                    </p>
                </div>

                {/* Action */}
                <Link
                    href="/"
                    replace
                    className="mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-action-primary-hover hover:shadow-md active:scale-[0.98]"
                >
                    <ArrowRight size={18} />
                    بازگشت به صفحه اصلی
                </Link>

                {/* Footer Note */}
                <span className="mt-8 text-xs text-muted-foreground/70">
                    شاید وقت یک فنجان قهوه و شروعی دوباره باشد!
                </span>
            </div>
        </main>
    );
};

export default NotFound;