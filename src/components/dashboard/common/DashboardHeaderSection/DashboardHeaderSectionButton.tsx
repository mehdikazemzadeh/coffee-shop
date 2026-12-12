import React from "react";
import { LucideIcon, Plus } from "lucide-react";

type DashboardHeaderSectionButtonProps = {
    buttonTitle?: string;
    buttonClassName?: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const DashboardHeaderSectionButton = ({
                                          buttonTitle,
                                          onClick,
                                          buttonClassName = "",
                                      }: DashboardHeaderSectionButtonProps) => {


    return (

        <>

            <button
                type="button"
                onClick={onClick}
                className={`text-primary cursor-pointer lg:hover:bg-primary/10 flex items-center gap-x-2 rounded-xl text-xs transition-colors md:text-sm lg:py-3.5 lg:px-5 ${buttonClassName}`}
            >

                <Plus className="xs:size-4 size-2.5 md:size-5" size={20} />


                {buttonTitle}
            </button>


        </>
    );
};

export default DashboardHeaderSectionButton;