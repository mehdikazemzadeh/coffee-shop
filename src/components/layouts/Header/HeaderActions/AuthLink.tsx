import { LogIn } from "lucide-react";
import Link from "next/link";

const AuthLink = () => {
    return (
        <Link
            href="/"
            // className="border-primary hover:bg-primary/10 text-primary flex justify-center gap-x-2.5 rounded-xl border px-4.5 py-2.5 transition-colors"
            className="hidden md:flex items-center gap-x-2.5"
        >
            <LogIn size="28" />

            <span className="leading-7 font-medium text-sm md:text-base shrink-0">ورود | ثبت نام</span>
        </Link>
    );
};

export default AuthLink;
