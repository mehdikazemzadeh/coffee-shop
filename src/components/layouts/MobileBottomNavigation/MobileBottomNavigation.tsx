import MobileNavigationItem from "@/components/layouts/MobileBottomNavigation/MobileNavigationItem";



const mobileNavigationLinks = [
    { id: 1, label: "خانه", icon: "home", href: "/" },
    { id: 2, label: "علاقه‌مندی‌ها", icon: "heart", href: "/wishlist" },
    { id: 3, label: "سبد خرید", icon: "shopping-bag", href: "/cart" },
    { id: 4, label: "حساب کاربری", icon: "user", href: "/account" },
] as const;

const MobileBottomNavigation = () => {
    return (
        <nav className="bg-bg-surface fixed right-0 bottom-4 left-0 z-40 mx-auto flex h-17 w-[90%] max-w-[480px] items-center justify-evenly rounded-full py-4 px-1.5 shadow-normal md:hidden">
            {mobileNavigationLinks.map((link) => (
                <MobileNavigationItem key={link.id} {...link} />
            ))}
        </nav>
    );
};

export default MobileBottomNavigation;
