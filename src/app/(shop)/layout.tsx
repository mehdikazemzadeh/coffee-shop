import MobileBottomNavigation from "@/components/layouts/Footer/MobileBottomNavigation/MobileBottomNavigation";
import Footer from "@/components/layouts/Footer/Footer";
import Header from "@/components/layouts/Header/Header";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <div className="flex min-h-dvh w-full flex-col">
            <Header />

            <main className="w-full flex-1 pt-8 md:pt-12 xl:pt-15">
                <div className="container">
                    {children}
                </div>
            </main>

            <MobileBottomNavigation />
            <Footer />
        </div>
    );
}
