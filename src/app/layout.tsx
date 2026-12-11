import type { Metadata } from "next";
import "./globals.css";
import { iranYekanX, morabba } from "@/config/fonts";
import ThemeProvider from "@/features/theme/ThemeProvider";
import Script from "next/script";
import NetworkStatus from "@/components/layouts/NetworkStatus";
import Toaster from "@/components/ui/toaster/Toaster";


const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";


export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),


    title: {
        default: "Golden Coffee | دنیای قهوه",
        template: "%s | Golden Coffee",
    },

    description:
        "تجربه‌ای متفاوت از دنیای قهوه؛ خرید انواع قهوه، قهوه‌ساز و تجهیزات تخصصی دم‌آوری با Golden Coffee.",
    applicationName: "Golden Coffee",

    keywords: [
        "خرید قهوه",
        "قهوه تخصصی",
        "قهوه ساز",
        "تجهیزات قهوه",
        "لوازم دم آوری قهوه",
        "Coffee Shop",
    ],

    authors: [{ name: "Mehdi Kazemzadeh" }],
    creator: "Mehdi Kazemzadeh",

    openGraph: {
        type: "website",
        locale: "fa_IR",
        url: "/",
        siteName: "Golden Coffee",
        title: "Golden Coffee | دنیای قهوه",
        description:
            "خرید قهوه، قهوه‌ساز و تجهیزات تخصصی قهوه با تجربه‌ای متفاوت.",
        images: [
            {
                url: "/logos/app-logo.png",
                width: 1200,
                height: 630,
                alt: "Golden Coffee",
            },
        ],


    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="fa"
            dir="rtl"
            suppressHydrationWarning
            className={`${iranYekanX.variable} ${morabba.variable}`}
        >
            <body>
                <Script id="theme-init" strategy="beforeInteractive">
                    {`
                        try {
                            var saved = localStorage.getItem("theme");
                            var isDark = saved
                                ? saved === "dark"
                                : window.matchMedia("(prefers-color-scheme: dark)").matches;
                            document.documentElement.classList.toggle("dark", isDark);
                        } catch (e) {}
                    `}
                </Script>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <Toaster />
                    {children}

                    <NetworkStatus />
                </ThemeProvider>
            </body>
        </html>
    );
}
