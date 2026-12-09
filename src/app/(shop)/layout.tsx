import Header from "@/components/layouts/Header/Header";
import MobileBottomNavigation from "@/components/layouts/MobileBottomNavigation/MobileBottomNavigation";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Header />
            {children}
            <MobileBottomNavigation />
        </>
    );
}
