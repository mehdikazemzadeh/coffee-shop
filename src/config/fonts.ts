
import localFont from "next/font/local";

export const iranYekanX = localFont({
    src: [
        {
            path: "../app/fonts/IranYekanX/IRANYekanXFaNum-Light.woff2",
            weight: "300",
            style: "normal",
        },
        {
            path: "../app/fonts/IranYekanX/IRANYekanXFaNum-Regular.woff2",
            weight: "400",
            style: "normal",
        },
        {
            path: "../app/fonts/IranYekanX/IRANYekanXFaNum-Medium.woff2",
            weight: "500",
            style: "normal",
        },
        {
            path: "../app/fonts/IranYekanX/IRANYekanXFaNum-Bold.woff2",
            weight: "700",
            style: "normal",
        },
    ],
    variable: "--font-iran-yekan",
    display: "swap",
});

export const morabba = localFont({
    src: [
        {
            path: "../app/fonts/Morabba/Morabba-Light.woff2",
            weight: "300",
            style: "normal",
        },
        {
            path: "../app/fonts/Morabba/Morabba-Medium.woff2",
            weight: "500",
            style: "normal",
        },
        {
            path: "../app/fonts/Morabba/Morabba-Bold.woff2",
            weight: "700",
            style: "normal",
        },
    ],
    variable: "--font-morabba",
    display: "swap",
});
