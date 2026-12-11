import Input from "@/components/ui/Input";
import { Bell, SearchIcon } from "lucide-react";
import ToggleTheme from "@/components/layouts/main/Header/HeaderActions/ToggleTheme";
import CartButton from "@/components/layouts/main/Header/HeaderActions/CartButton";
import CurrentDate from "@/components/layouts/dashboard/components/CurrentDate";
import { Suspense } from "react";

const DashboardHeader = () => {
    return (
        <header className="flex items-center justify-between shrink-0 w-full h-22 px-5 sm:px-7 bg-bg-surface lg:rounded-2xl shadow-normal text-foreground lg:dark:darker-gradient">


            <div className="w-85">
                <Input  icon={<SearchIcon/>} placeHolder="جستجو در داشبورد ...." name="search"/>
            </div>

            <div className="flex items-center gap-x-6">
                <ToggleTheme size={24} />

                <CartButton size={24}/>

                <button type="button" className="cursor-pointer">
                    <Bell size={24} />
                </button>

                <span className="w-px h-10 bg-border-default rounded-full"></span>



                    <CurrentDate className="text-foreground/80 tracking-wide" />



            </div>


        </header>
    );
};

export default DashboardHeader;