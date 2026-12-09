import { LogIn } from "lucide-react";
import Link from "next/link";

const AuthLink = () => {
    return (
        <Link
            href="/"
            // className="border-primary hover:bg-primary/10 text-primary flex justify-center gap-x-2.5 rounded-xl border px-4.5 py-2.5 transition-colors"
            className="hidden items-center gap-x-2.5 md:flex"
        >
            <LogIn size="28" />

            <span className="md:hidden lg:block lg:text-sm xl:text-base shrink-0 text-sm leading-7 font-medium md:text-base">
                ورود | ثبت نام
            </span>
        </Link>
    );
};

export default AuthLink;
