import ToggleTheme from "@/components/layouts/main/Header/HeaderActions/ToggleTheme";
import AuthLink from "@/components/layouts/main/Header/HeaderActions/AuthLink";
import SearchButton from "@/components/layouts/main/Header/SearchButton";
import { HeaderProps } from "@/components/layouts/main/Header/Header";
import CartButton from "@/components/layouts/main/Header/HeaderActions/CartButton";
import { Suspense } from "react";
import AuthLinkSkeleton from "@/components/layouts/main/Header/components/AuthLinkSkeleton";

const HeaderActions = ({ main }: HeaderProps) => {
    return (
        <div className="flex items-center gap-x-4 lg:gap-x-7">
            <SearchButton />

            <ToggleTheme />

            <CartButton />

            {main ? (
                <span className="hidden h-12 w-px rounded-full bg-white/10 md:block"></span>
            ) : (
                <span className="bg-border-default hidden h-12 w-px rounded-full md:block"></span>
            )}

            <Suspense fallback={<AuthLinkSkeleton />}>
                <AuthLink />
            </Suspense>
        </div>
    );
};

export default HeaderActions;
