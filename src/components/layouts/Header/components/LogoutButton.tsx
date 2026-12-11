"use client"

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/auth-client";
import { toast } from "sonner";

const LogoutButton = () => {

    const router = useRouter();

    const handleLogout = async () => {
        const {error} = await authClient.signOut()

        if (error) {
            toast.error("خروج ناموفق بود");
            return;
        }
        toast.success("از حساب خارج شدید")

        router.refresh()
    }


    return (
        <button onClick={handleLogout} className="px-2 py-3 rounded-lg text-sm text-center w-full bg-red-500/10 text-red-500 cursor-pointer">
            خروج از حساب کاربری
        </button>
    );
};

export default LogoutButton;