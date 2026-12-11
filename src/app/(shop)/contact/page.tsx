import { Coffee, Mail, Phone, Clock3 } from "lucide-react";
import HeroSection from "@/components/sections/HeroSection";
import ContactForm from "@/features/contact/components/ContactForm";
import { createPageMetadata } from "@/features/seo/metadata";
import { Metadata } from "next";

export const metadata: Metadata = createPageMetadata({
    title: "تماس با گلدن کافی",
    description:
        "برای دریافت راهنمایی، مشاوره خرید و ارتباط با تیم پشتیبانی گلدن کافی با ما در تماس باشید.",
    image: "/images/og/contact.jpg",
    url: "/contact",
});

const ContactUs = () => {
    return (
        <section className="container mx-auto mt-10 px-4 sm:mt-14 md:mt-16 lg:mt-20">
            <HeroSection
                title="با ما در ارتباط باشید"
                desc="سؤالی دارید یا به راهنمایی نیاز دارید؟ ما اینجا هستیم تا تجربه خرید بهتری برای شما بسازیم."
                titleClass="text-2xl! sm:text-3xl! lg:text-4xl!"
            />

            <div className="shadow-normal bg-bg-surface mt-8 grid grid-cols-1 gap-6 rounded-2xl p-4 sm:mt-10 sm:gap-8 sm:p-6 lg:mt-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,1fr)] lg:gap-10 lg:p-8">
                <ContactForm />

                <aside className="border-primary/10 bg-primary/[0.04] dark:border-primary/20 dark:bg-primary/[0.08] relative flex flex-col justify-between overflow-hidden rounded-xl border p-5 sm:p-8">
                    <div className="relative z-10">
                        <div className="border-primary/10 bg-primary/10 text-primary mb-6 flex size-12 items-center justify-center rounded-2xl border sm:mb-7 sm:size-14">
                            <Coffee size={26} />
                        </div>

                        <h3 className="text-foreground text-lg font-semibold sm:text-xl">
                            یک فنجان فاصله تا گفت‌وگو!
                        </h3>

                        <p className="text-muted-foreground mt-3 text-xs leading-7 sm:mt-4 sm:text-sm sm:leading-8">
                            ما به ارتباط با مشتریان‌مان اهمیت می‌دهیم. نظرات،
                            پیشنهادها و سؤالات شما به ما کمک می‌کند تا خدمات
                            بهتری ارائه دهیم.
                        </p>
                    </div>

                    <div className="relative z-10 mt-8 space-y-5 sm:mt-12 sm:space-y-6">
                        {[
                            {
                                icon: Phone,
                                title: "پشتیبانی تلفنی",
                                description: "پاسخ‌گویی به سؤالات شما",
                            },
                            {
                                icon: Mail,
                                title: "ارتباط از طریق ایمیل",
                                description: "ارسال پیشنهادها و درخواست‌ها",
                            },
                            {
                                icon: Clock3,
                                title: "زمان پاسخ‌گویی",
                                description: "در اولین فرصت",
                            },
                        ].map(({ icon: Icon, title, description }) => (
                            <div
                                key={title}
                                className="flex items-center gap-3 sm:gap-4"
                            >
                                <div className="border-border-default bg-ui-surface text-primary flex size-10 shrink-0 items-center justify-center rounded-xl border shadow-sm sm:size-11">
                                    <Icon size={18} />
                                </div>

                                <div>
                                    <p className="text-muted-foreground text-xs">
                                        {title}
                                    </p>
                                    <p className="text-foreground mt-1 text-xs font-medium sm:text-sm">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="border-primary/[0.06] dark:border-primary/[0.1] pointer-events-none absolute -bottom-20 -left-20 size-64 rounded-full border-[35px]" />
                    <div className="bg-primary/[0.06] dark:bg-primary/[0.1] pointer-events-none absolute -top-12 -right-12 size-40 rounded-full" />
                </aside>
            </div>
        </section>
    );
};

export default ContactUs;
