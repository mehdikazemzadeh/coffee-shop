import Input from "@/components/ui/Input";
import { Bell, SearchIcon } from "lucide-react";
import ToggleTheme from "@/components/layouts/main/Header/HeaderActions/ToggleTheme";
import CartButton from "@/components/layouts/main/Header/HeaderActions/CartButton";
import CurrentDate from "@/components/layouts/dashboard/components/CurrentDate";
import DashboardHeaderMenuButton from "@/components/layouts/dashboard/DashboardHeader/DashboardHeaderMenuButton";

type Props = {
    openMenu: () => void;
};

const DashboardHeader = ({openMenu}: Props) => {
    return (
        <header
            className="bg-bg-surface shadow-normal text-foreground border-border-strong lg:dark:darker-gradient flex h-22 w-full shrink-0 items-center justify-between px-5 sm:px-7 md:border lg:rounded-2xl">
            <div className="hidden lg:block w-85">
                <Input
                    icon={<SearchIcon />}
                    placeHolder="جستجو در داشبورد ...."
                    name="search"
                />
            </div>

            <DashboardHeaderMenuButton openMenu={openMenu} />

            <div className="flex items-center gap-x-6">
                <ToggleTheme className="block! lg:flex!" />

                <CartButton isDropdownOpen={false} className="flex!" />

                <button type="button" className="cursor-pointer">
                    <Bell />
                </button>

                <span className="hidden lg:block bg-border-default h-10 w-px rounded-full"></span>

                <CurrentDate className="hidden lg:block text-foreground/80 text-sm tracking-wide select-none" />
            </div>
        </header>
    );
};

export default DashboardHeader;
