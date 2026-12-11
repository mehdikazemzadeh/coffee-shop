import Footer from "@/components/layouts/main/Footer/Footer";
import Header from "@/components/layouts/main/Header/Header";
import MobileBottomNavigationWrapper from "@/components/layouts/main/Footer/MobileBottomNavigation/MobileBottomNavigationWrapper";
import { Suspense } from "react";
export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Header main />

            {children}

            <Suspense fallback={null}>
                <MobileBottomNavigationWrapper />
            </Suspense>

            <Footer />
        </>
    );
}
