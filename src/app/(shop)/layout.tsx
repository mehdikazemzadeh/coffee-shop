import Header from "@/components/layouts/Header/Header";
import MobileBottomNavigation from "@/components/layouts/MobileBottomNavigation/MobileBottomNavigation";
import Footer from "@/components/layouts/Footer/Footer";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Header />
            {children}
            <MobileBottomNavigation />
            <Footer />
        </>
    );
}
