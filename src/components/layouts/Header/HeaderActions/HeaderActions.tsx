import ToggleTheme from "@/components/layouts/Header/HeaderActions/ToggleTheme";
import CartButton from "@/components/layouts/Header/HeaderActions/CartButton";
import AuthLink from "@/components/layouts/Header/HeaderActions/AuthLink";

const HeaderActions = () => {
    return (
        <div className="flex items-center gap-x-6">
            <ToggleTheme />

            <CartButton />

            <span className="bg-border-strong hidden h-10 w-px rounded-full md:block"></span>

            <AuthLink />
        </div>
    );
};

export default HeaderActions;
