import LogoType from "@/components/svgs/logos/LogoType";
import Link from "next/link";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <div className="min-h-screen flex-center flex-col text-foreground">


            <Link href="/">
                <LogoType className="text-orange-300" />
            </Link>

            <div className="w-90 mt-15 mb-6 rounded-2xl p-7 bg-bg-surface shadow-normal">

                {children}
            </div>

            <p className="text-sm font-regular select-none">
                با عضویت در سایت، <span className="text-primary underline">قوانین</span>{" "}و شرایط Coffee را پذیرفته اید.
            </p>

        </div>);
}
