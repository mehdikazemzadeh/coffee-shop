import Footer from "@/components/layouts/main/Footer/Footer";
import Header from "@/components/layouts/main/Header/Header";
import MobileBottomNavigationWrapper from "@/components/layouts/main/Footer/MobileBottomNavigation/MobileBottomNavigationWrapper";
import { Suspense } from "react";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <div className="flex min-h-dvh w-full flex-col">
            <Header />

            <main className="w-full flex-1 pt-8 md:pt-12 xl:pt-15">
                <div className="container">{children}</div>
            </main>

            <Suspense fallback={null}>
                <MobileBottomNavigationWrapper />
            </Suspense>

            <Footer />
        </div>
    );
}
