import Footer from "@/components/layouts/Footer/Footer";
import Header from "@/components/layouts/Header/Header";
import MobileBottomNavigationWrapper
    from "@/components/layouts/Footer/MobileBottomNavigation/MobileBottomNavigationWrapper";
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
