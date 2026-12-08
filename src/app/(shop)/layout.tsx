import Header from "@/components/layouts/Header/Header";
import MobileBottomNavigation from "@/components/layouts/MobileBottomNavigation/MobileBottomNavigation";
import MobileMenu from "@/components/layouts/Header/MobileMenu/MobileMenu";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Header />
            {children}
            <MobileBottomNavigation />
        </>
    );
}
