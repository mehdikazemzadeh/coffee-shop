import Input from "@/components/ui/Input";
import { Bell, SearchIcon } from "lucide-react";
import ToggleTheme from "@/components/layouts/main/Header/HeaderActions/ToggleTheme";
import CartButton from "@/components/layouts/main/Header/HeaderActions/CartButton";
import CurrentDate from "@/components/layouts/dashboard/components/CurrentDate";




const DashboardHeader = () => {
    return (
        <header
            className="bg-bg-surface shadow-normal text-foreground md:border border-border-strong lg:dark:darker-gradient flex h-22 w-full shrink-0 items-center justify-between px-5 sm:px-7 lg:rounded-2xl">
            <div className="w-85">
                <Input
                    icon={<SearchIcon />}
                    placeHolder="جستجو در داشبورد ...."
                    name="search"
                />
            </div>

            <div className="flex items-center gap-x-6">
                <ToggleTheme size={24} />

                <CartButton size={24} />

                <button type="button" className="cursor-pointer">
                    <Bell size={24} />
                </button>

                <span className="bg-border-default h-10 w-px rounded-full"></span>

                <CurrentDate className="text-foreground/80 text-sm tracking-wide select-none" />
            </div>
        </header>
    );
};

export default DashboardHeader;
