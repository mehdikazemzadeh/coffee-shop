import Image from "next/image";
import { getCurrentSession } from "@/lib/auth/auth-session";

const DashboardSidebarHeader = async () => {
    const session = await getCurrentSession();

    const initials = session?.user.name
        ?.trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0])
        .join(" ");

    return (
        <div className="border-b-border-default relative mb-6 flex min-w-0 items-center gap-x-3 border-b pb-6 select-none">
            <div className="flex size-12">
                {session?.user.image ? (
                    <Image
                        className="shrink-0 rounded-full"
                        width={48}
                        height={48}
                        src={session?.user?.image}
                        alt="Profile"
                    />
                ) : session?.user.name ? (
                    <span className="flex-center size-12 rounded-full bg-orange-300 dark:bg-primary text-xl">
                        {initials || "?"}
                    </span>
                ) : (
                    <Image
                        className="rounded-full"
                        width={48}
                        height={48}
                        src="/images/Profile-Image.png"
                        alt="Profile"
                    />
                )}
            </div>

            {/*<button className="absolute bottom-1/3 left-1/4 rounded-full bg-primary size-8  flex-center">*/}
            {/*    <Camera size={20} />*/}
            {/*</button>*/}

            <div className="flex min-w-0 flex-1 flex-col gap-y-2.5 text-xs">
                <span className="truncate">{session?.user.name}</span>
                <span className="truncate text-wrap">
                    {session?.user.phone || session?.user.email}
                </span>
            </div>

            <div
                className={`mr-auto rounded-full px-2 py-1.5 text-xs ${
                    session?.user.role === "admin"
                        ? "bg-purple-500/10 text-purple-500 dark:text-purple-400"
                        : session?.user.role === "seller"
                          ? "bg-emerald-500/10 text-emerald-500"
                          : "bg-blue-500/10 text-blue-500"
                } `}
            >
                {session?.user.role === "admin"
                    ? "ادمین"
                    : session?.user.role === "seller"
                      ? "فروشنده"
                      : "کاربر"}
            </div>
        </div>
    );
};

export default DashboardSidebarHeader;
