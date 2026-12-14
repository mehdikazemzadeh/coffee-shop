"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/auth-client";
import { toast } from "sonner";

const LogoutButton = () => {
    const router = useRouter();

    const handleLogout = async () => {
        const { error } = await authClient.signOut();

        if (error) {
            toast.error("خروج ناموفق بود");
            return;
        }
        toast.success("از حساب خارج شدید");


        router.refresh();
    };

    return (
        <button
            onClick={handleLogout}
            className="w-full cursor-pointer rounded-lg select-none bg-red-500/10 px-2 py-3 text-center text-sm text-red-500 dark:text-red-400"
        >
            خروج از حساب کاربری
        </button>
    );
};

export default LogoutButton;
