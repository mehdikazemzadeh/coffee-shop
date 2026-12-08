import type { Metadata } from "next";
import "./globals.css";
import { iranYekanX, morabba } from "@/config/fonts";
import ThemeProvider from "@/features/theme/ThemeProvider";
import Script from "next/script";

export const metadata: Metadata = {
    metadataBase: new URL("http://localhost:3000/"),

    title: "Coffee Shop | دنیای قهوه",
    description:
        "تجربه‌ای متفاوت از دنیای قهوه؛ خرید انواع قهوه، قهوه‌ساز و تجهیزات تخصصی دم‌آوری با Coffee Shop.",
    applicationName: "Coffee Shop",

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
        siteName: "Coffee Shop",
        title: "Coffee Shop | دنیای قهوه",
        description:
            "خرید قهوه، قهوه‌ساز و تجهیزات تخصصی قهوه با تجربه‌ای متفاوت.",
        images: [
            {
                url: "/logos/app-logo.png",
                width: 1200,
                height: 630,
                alt: "Coffee Shop",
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
            <head>
                <Script
                    dangerouslySetInnerHTML={{
                        __html: `
                            (function () {
                                const savedTheme = localStorage.getItem("theme");

                                const theme = savedTheme ||
                                    (window.matchMedia("(prefers-color-scheme: dark)").matches
                                        ? "dark"
                                        : "light");

                                document.documentElement.classList.toggle(
                                    "dark",
                                    theme === "dark"
                                );
                            })();
                        `,
                    }}
                />
            </head>
            <body>
                <ThemeProvider>{children}</ThemeProvider>
            </body>
        </html>
    );
}
