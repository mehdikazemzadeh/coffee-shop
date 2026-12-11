import Logo from "@/components/svgs/logos/Logo";
import LogoType from "@/components/svgs/logos/LogoType";
import Link from "next/link";
import { ChevronUp, Mail, MapPin, Phone } from "lucide-react";
import FooterSocialLink from "@/components/layouts/main/Footer/components/FooterSocialLink";
import Instagram from "@/components/svgs/socials/Instagram";
import Telegram from "@/components/svgs/socials/Telegram";
import WhatsApp from "@/components/svgs/socials/WhatsApp";
import YouTube from "@/components/svgs/socials/YouTube";
import Permission from "@/components/layouts/main/Footer/components/permission/Permission";
import FooterBottom from "@/components/layouts/main/Footer/components/FooterBottom";
import CurveSvg from "@/components/svgs/CurveSvg";
import { ComponentType, SVGProps } from "react";

export type FooterLinkType = {
    id: number;
    label: string;
    href: string;
};

export const footerQuickLinks: FooterLinkType[] = [
    { id: 1, label: "فروشگاه", href: "/shop" },
    { id: 2, label: "وبلاگ", href: "/blog" },
    { id: 3, label: "درباره ما", href: "/about" },
    { id: 4, label: "تماس با ما", href: "/contact" },
];

export const footerCoffeeLinks: FooterLinkType[] = [
    { id: 1, label: "سؤالات متداول", href: "/faq" },
    { id: 2, label: "راهنمای خرید قهوه", href: "/coffee-guide" },
    { id: 3, label: "انواع قهوه", href: "/coffee-types" },
    { id: 4, label: "روش‌های دم‌آوری قهوه", href: "/brewing-methods" },
];

export type SocialLinkType = {
    id: number;
    href: string;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const socialLinks: SocialLinkType[] = [
    {
        id: 1,
        href: "https://instagram.com/",
        icon: Instagram,
    },
    {
        id: 2,
        href: "https://t.me/",
        icon: Telegram,
    },
    {
        id: 3,
        href: "https://wa.me/",
        icon: WhatsApp,
    },
    {
        id: 4,
        href: "https://youtube.com/",
        icon: YouTube,
    },
];

const Footer = () => {
    return (
        <div className="relative mt-25 bg-[#3F3F46] px-6 pt-8 pb-8 text-gray-300 sm:px-9 md:mt-40 md:px-5 lg:px-10 lg:pt-15.5">
            <CurveSvg className="text-background absolute inset-x-0 top-0 mx-auto hidden rotate-180 md:block" />

            <div className="md:flex-center text-foreground absolute inset-x-0 top-0 mx-auto hidden size-7.5 -translate-y-4 rounded-full border-3 border-orange-300">
                <ChevronUp size={20} />
            </div>

            <div className="mx-auto sm:w-[80%]">
                <div className="flex flex-col flex-wrap justify-between sm:items-center md:flex-row lg:gap-x-5">
                    <div className="space-y-6 md:space-y-4.5">
                        <div className="flex items-center gap-x-5">
                            <Logo className="size-13" />
                            <LogoType />
                        </div>

                        <p className="w-89.5 text-sm leading-7.5 font-normal md:text-base lg:w-120">
                            ما برآنیم تا با پیشرو بودن در فرآیند تولید، نوع و
                            کیفیت محصول، خدمات و توزیع، الگویی برای تولیدکنندگان
                            ایرانی باشیم و به مرجع فرهنگ قهوه در ایران تبدیل
                            شویم. می‌پنداریم که نظر مردم ایران و منطقه باید نسبت
                            به کالای ایرانی بهبود یابد و در این راستا با اشتیاق
                            می‌کوشیم.
                        </p>
                    </div>

                    <div className="mt-10 flex items-center gap-x-15 md:mt-0 md:gap-x-10 lg:mt-6 lg:gap-x-20">
                        <div className="flex flex-col gap-y-6">
                            <h3 className="font-semibold text-white md:text-xl">
                                دسترسی سریع
                            </h3>

                            <div className="flex flex-col gap-y-5">
                                {footerQuickLinks.map(
                                    (link: FooterLinkType) => (
                                        <Link
                                            key={link.id}
                                            href={link.href}
                                            className="relative inline-flex items-center gap-x-3 text-sm font-medium transition-colors before:h-1 before:w-2.5 before:shrink-0 before:rounded-full before:bg-gray-300 before:content-[''] hover:text-orange-300 hover:before:bg-orange-300"
                                        >
                                            {link.label}
                                        </Link>
                                    ),
                                )}
                            </div>
                        </div>

                        <div className="flex flex-col gap-y-6">
                            <h3 className="font-semibold text-white md:text-xl">
                                دنیای قهوه
                            </h3>

                            <div className="flex flex-col gap-y-5">
                                {footerCoffeeLinks.map(
                                    (link: FooterLinkType) => (
                                        <Link
                                            key={link.id}
                                            href={link.href}
                                            className="relative inline-flex items-center gap-x-3 text-sm font-medium transition-colors before:h-1 before:w-2.5 before:shrink-0 before:rounded-full before:bg-gray-300 before:content-[''] hover:text-orange-300 hover:before:bg-orange-300"
                                        >
                                            {link.label}
                                        </Link>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 flex flex-col gap-y-6 min-[1681px]:!w-auto min-[1681px]:!flex-col lg:mt-8 2xl:w-full 2xl:flex-row 2xl:justify-between">
                        <div className="flex flex-col gap-y-6 font-medium">
                            <h3 className="font-semibold text-white md:text-xl">
                                ارتباط با ما
                            </h3>

                            <span className="text flex items-center gap-x-2.5 text-sm">
                                <MapPin size={18} />
                                بلوار میرداماد، خیابان البرز، کوچه قبادیان شرقی،
                                پلاک ۳۳
                            </span>

                            <div className="flex items-center justify-between text-sm">
                                <span className="flex items-center gap-x-2.5 text-orange-300">
                                    <Mail size={18} />
                                    info@Coffee.com
                                </span>
                                <div className="flex items-center gap-x-4">
                                    <span
                                        dir="ltr"
                                        className="flex items-center gap-x-2.5"
                                    >
                                        0902 123 6628
                                        <Phone size={18} />
                                    </span>

                                    <span dir="ltr">021 - 6789012</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between sm:gap-x-14">
                            <div className="flex items-center gap-x-2.5">
                                {socialLinks.map((link: SocialLinkType) => {
                                    const Icon = link.icon;

                                    return (
                                        <FooterSocialLink
                                            href={link.href}
                                            key={link.id}
                                        >
                                            <Icon className="size-5" />
                                        </FooterSocialLink>
                                    );
                                })}
                            </div>

                            <Permission />
                        </div>
                    </div>
                </div>

                <FooterBottom />
            </div>
        </div>
    );
};

export default Footer;
