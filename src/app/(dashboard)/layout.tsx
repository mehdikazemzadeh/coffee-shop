import MobileBottomNavigationWrapper
    from "@/components/layouts/main/Footer/MobileBottomNavigation/MobileBottomNavigationWrapper";

export const instant = false;

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (

        <section className="mx-auto flex max-w-[1440px] lg:items-start lg:gap-x-4 lg:p-9 xl:gap-x-8 mb-20 md:mb-0">
            {children}
            <MobileBottomNavigationWrapper />
        </section>

    );
}
