import { Heart, LogIn, LucideIcon, ShoppingBag, UserRound } from "lucide-react";
import Link from "next/link";
import { getCurrentSession } from "@/lib/auth/auth-session";
import Image from "next/image";
import LogoutButton from "@/components/layouts/Header/components/LogoutButton";


export type ProfileLinkType = {
    id: number;
    label: string;
    href: string;
    icon: LucideIcon;
};


const profileLinks = [
    {
        id: 1,
        label: "پروفایل من",
        href: "/account",
        icon: UserRound,
    },
    {
        id: 2,
        label: "سفارش‌های من",
        href: "/account/orders",
        icon: ShoppingBag,
    },
    {
        id: 3,
        label: "علاقه‌مندی‌ها",
        href: "/wishlist",
        icon: Heart,
    },
];


const AuthLink = async () => {
    const session = await getCurrentSession();



    return (
        <>


            {
                session ? (
                    <div className="relative group">

                        <Link href="/">
                            <UserRound size={28}/>
                        </Link>


                        <div className="bg-bg-surface border-border-strong text-foreground invisible absolute top-full left-0 z-50 mt-3 w-62 p-5 rounded-2xl border opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                            <div className="flex items-center gap-x-4 pb-3 mb-3 border-b border-border-default">
                                <div className="">
                                    <Image width={44} height={44} className="rounded-full"  src="/logos/avatar-mp.jpg" alt="User Avatar" />
                                </div>
                                <div className="space-y-2.5">
                                    <span className="text-xs line-clamp-1">{session.user.name}</span>

                                    {
                                        session.user.phone && (
                                            <span className="text-xs line-clamp-1">{session.user.phone}</span>
                                        )
                                    }

                                </div>
                            </div>
                            <div className="pb-3 mb-3 border-b border-border-default">

                                {
                                    profileLinks.map((link) => (
                                        <Link className="px-2 py-3 rounded-lg text-sm flex items-center gap-x-2.5 hover:bg-border-subtle" key={link.id} href={link.href}>

                                            <link.icon size={22}/>
                                            {link.label}
                                        </Link>

                                    ))
                                }

                            </div>

                            <LogoutButton />

                        </div>

                    </div>
                ) : (
                    <Link
                        href="/login"
                        className="hidden items-center gap-x-2.5 transition-colors md:flex"
                    >
                        <LogIn className="lg:inline" size="26" />

                        <span className="shrink-0 text-sm leading-7 font-medium md:hidden md:text-base lg:block lg:text-sm xl:text-base">
                                ورود | ثبت نام
                        </span>
                    </Link>
                )
            }

        </>


    );
};

export default AuthLink;
