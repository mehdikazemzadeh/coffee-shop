import MobileBottomNavigation from "@/components/layouts/MobileBottomNavigation/MobileBottomNavigation";
import Footer from "@/components/layouts/Footer/Footer";
import Header from "@/components/layouts/Header/Header";
export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Header main />


            {children}
            <MobileBottomNavigation />
            <Footer />
        </>
    );
}
