import ToggleTheme from "@/components/layouts/Header/HeaderActions/ToggleTheme";
import CartButton from "@/components/layouts/Header/HeaderActions/CartButton";
import AuthLink from "@/components/layouts/Header/HeaderActions/AuthLink";

const HeaderActions = () => {
    return (
        <div className="flex items-center gap-x-6">
            <ToggleTheme />

            <CartButton />

            <span className="hidden md:block bg-border-strong h-10 w-px rounded-full"></span>

            <AuthLink />
        </div>
    );
};

export default HeaderActions;
