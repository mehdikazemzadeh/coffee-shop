import Header from "@/components/layouts/Header/Header";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Header />

            {children}
        </>
    );
}
