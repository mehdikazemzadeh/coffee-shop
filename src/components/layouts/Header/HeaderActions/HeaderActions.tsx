import ToggleTheme from "@/components/layouts/Header/HeaderActions/ToggleTheme";
import CartButton from "@/components/layouts/Header/HeaderActions/CartButton";
import AuthLink from "@/components/layouts/Header/HeaderActions/AuthLink";
import SearchButton from "@/components/layouts/Header/SearchButton";
import { HeaderProps } from "@/components/layouts/Header/Header";

const HeaderActions = ({ main }: HeaderProps) => {
    return (
        <div className="flex items-center gap-x-4 lg:gap-x-7">
            <SearchButton />

            <ToggleTheme />

            <CartButton />

            {
                main ? (
                    <span className=" bg-white/10 hidden h-12 w-px rounded-full md:block"></span>

                ) : (
                    <span className=" bg-border-default hidden h-12 w-px rounded-full md:block"></span>
                )
            }
            <AuthLink />
        </div>
    );
};

export default HeaderActions;
