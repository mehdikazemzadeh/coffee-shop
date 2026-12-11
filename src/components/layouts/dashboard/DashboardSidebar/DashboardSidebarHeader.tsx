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
        <div className="relative flex items-center gap-x-3 mb-6 pb-6 border-b border-b-border-default">

            <div className="rounded-full size-12 flex items-center">
                {
                    session?.user.image ? (
                        <Image className="rounded-full" width={56} height={56} src={session?.user?.image}
                               alt="Profile" />
                    ) : session?.user.name ? (
                        <span className="text-xl size-12 rounded-full flex-center bg-orange-200">
                            {initials || "?"}
                        </span>
                    ) : (
                        <Image className="rounded-full" width={56} height={56} src="/images/Profile-Image.png"
                               alt="Profile" />

                    )
                }
            </div>
            
            {/*<button className="absolute bottom-1/3 left-1/4 rounded-full bg-primary size-8  flex-center">*/}
            {/*    <Camera size={20} />*/}
            {/*</button>*/}

            <div className="text-xs flex flex-col gap-y-2.5">
                <span className="">{session?.user.name}</span>
                {
                    session?.user.phone ? (
                        <span className="">{session?.user.phone}</span>

                    ) : (
                        <span className="">{session?.user.email}</span>

                    )
                }
            </div>

        </div>
    );
};

export default DashboardSidebarHeader;