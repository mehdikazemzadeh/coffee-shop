import {
    Heart,
    LayoutDashboard,
    LogIn,
    LucideIcon,
    ShoppingBag,
    Store,
    UserRound,
} from "lucide-react";
import Link from "next/link";
import { getCurrentSession } from "@/lib/auth/auth-session";
import Image from "next/image";
import LogoutButton from "@/components/layouts/main/Header/components/LogoutButton";

type UserRole = "admin" | "seller" | "user";

export type ProfileLinkType = {
    id: number;
    label: string;
    href: string;
    icon: LucideIcon;
};

const profileLinksByRole: Record<UserRole, ProfileLinkType[]> = {
    admin: [
        {
            id: 1,
            label: "پروفایل من",
            href: "/account",
            icon: UserRound,
        },
        {
            id: 2,
            label: "پنل مدیریت",
            href: "/admin",
            icon: LayoutDashboard,
        },
        {
            id: 3,
            label: "سفارش‌های من",
            href: "/account/orders",
            icon: ShoppingBag,
        },
        {
            id: 4,
            label: "علاقه‌مندی‌ها",
            href: "/wishlist",
            icon: Heart,
        },
    ],

    seller: [
        {
            id: 1,
            label: "پروفایل من",
            href: "/account",
            icon: UserRound,
        },
        {
            id: 2,
            label: "پنل فروشندگی",
            href: "/seller",
            icon: Store,
        },
        {
            id: 3,
            label: "سفارش‌های من",
            href: "/account/orders",
            icon: ShoppingBag,
        },
        {
            id: 4,
            label: "علاقه‌مندی‌ها",
            href: "/wishlist",
            icon: Heart,
        },
    ],

    user: [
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
    ],
};

const isUserRole = (role: unknown): role is UserRole => {
    return role === "admin" || role === "seller" || role === "user";
};

const AuthLink = async () => {
    const session = await getCurrentSession();

    const role = session?.user.role;

    const menuLinks = isUserRole(role)
        ? profileLinksByRole[role]
        : profileLinksByRole.user;
    const initials = session?.user.name
        ?.trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0])
        .join(" ");


    return (
        <>
            {session ? (
                <div className="group relative">
                    <button
                        className="flex-center group-hover:text-primary cursor-pointer transition-colors duration-200">
                        <UserRound size={28} />
                    </button>

                    <div
                        className="bg-bg-surface select-none border-border-strong text-foreground invisible absolute top-full left-0 z-50 mt-3 w-62 rounded-2xl border p-5 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                        <div className="border-border-default mb-3 flex items-center gap-x-4 border-b pb-3">
                            <div className="">


                                {
                                    session?.user?.image ? (
                                        <Image
                                            width={44}
                                            height={44}
                                            className="rounded-full"
                                            src={
                                                session.user.image
                                                    ? session.user.image
                                                    : "/logos/avatar-mp.jpg"
                                            }
                                            alt="User Avatar"
                                        />
                                    ) : session.user.name ? (
                                        <span className="flex-center rounded-full size-11  bg-orange-300 ">{
                                            initials || ""
                                        }</span>
                                    ) : (
                                        <Image
                                            width={44}
                                            height={44}
                                            className="rounded-full"
                                            src="/logos/avatar-mp.jpg"
                                            alt="User Avatar"
                                        />
                                    )
                                }


                            </div>
                            <div className="space-y-2.5">
                                    <span className="line-clamp-1 text-xs">
                                {session.user.name}
                            </span>

                                {session.user.phone ? (
                                    <span className="line-clamp-1 text-xs">
                                        {session.user.phone}
                                    </span>
                                ) : session.user.email && (
                                    <span className="line-clamp-1 text-xs">
                                        {session.user.email}
                                    </span>
                                )
                                }
                            </div>
                        </div>
                        <div className="border-border-default mb-3 border-b pb-3">
                            {menuLinks.map((link) => (
                                <Link
                                    className="hover:bg-border-subtle flex items-center gap-x-2.5 rounded-lg px-2 py-3 text-sm"
                                    key={link.id}
                                    href={link.href}
                                >
                                    <link.icon size={22} />
                                    {link.label}
                                </Link>
                            ))}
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

                    <span
                        className="shrink-0 text-sm leading-7 font-medium md:hidden md:text-base lg:block lg:text-sm xl:text-base">
                ورود | ثبت نام
                </span>
                </Link>
            )}
        </>
    );
};

export default AuthLink;
