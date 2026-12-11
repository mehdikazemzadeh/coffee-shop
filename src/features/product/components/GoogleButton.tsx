"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth/auth-client";
import { toast } from "sonner";
import BouncingDots from "@/components/ui/loading/BouncingDots";


const GoogleButton = () => {

    const [loading, setLoading] = useState(false);

    const handleSocialLogin = async () => {

        try {
            setLoading(true);

            const { error } = await authClient.signIn.social({
                provider: "google",
                callbackURL: "/",
            });

            if (error) {
                toast.error(error.message || "ورود ناموفق بود");
            }


        } catch (err) {
            toast.error("خطایی در فرایند ورود رخ داد");
        } finally {
            setLoading(false);
        }
    };


    return (
        <button
            onClick={handleSocialLogin}
            type="button"
            disabled={loading}
            className="flex-center bg-primary h-12 w-full cursor-pointer gap-x-2.5 rounded-lg text-sm text-white transition-colors active:scale-98">
            <svg
                className="size-4"
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
            >
                <path
                    fill="currentColor"
                    d="M21.456 10.154c.123.659.19 1.348.19 2.067c0 5.624-3.764 9.623-9.449 9.623A9.84 9.84 0 0 1 2.353 12a9.84 9.84 0 0 1 9.844-9.844c2.658 0 4.879.978 6.583 2.566l-2.775 2.775V7.49c-1.033-.984-2.344-1.489-3.808-1.489c-3.248 0-5.888 2.744-5.888 5.993s2.64 5.999 5.888 5.999c2.947 0 4.953-1.686 5.365-4h-5.365v-3.839z"
                ></path>
            </svg>

            <span>
                {loading
                    ? <BouncingDots/>
                    : "ادامه با حساب گوگل"}
            </span>
        </button>
    );
};

export default GoogleButton;
