import Link from "next/link";
import { Plus } from "lucide-react";
import React, { ReactNode } from "react";

export type SectionTitleProps = {
    title?: string;
    desc?: string;
    actions?: ReactNode;
    className?: string;
    titleClass?: string;
    descClass?: string;
    button?: ReactNode;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
} & (
    | {
    link: string;
    href: string;
}
    | {
    link?: never;
    href?: never;
}
    );

const DashboardHeaderSection = ({
                                    title,
                                    desc,
                                    link,
                                    href,
                                    actions,
                                    className,
                                    titleClass,
                                    descClass,
                                    button,
                                    onClick,
                                }: SectionTitleProps) => {
    return (
        <div
            className={`text-foreground mb-5 flex items-center justify-between md:mb-8 ${className ? className : ""}`}
        >
            <div className="space-y-0.5 md:space-y-1.5">
                <h2
                    className={`font-display text-xl font-semibold lg:text-xl ${titleClass ? titleClass : ""}`}
                >
                    {title}
                </h2>

                {desc && (
                    <span
                        className={`font-display text-md font-light sm:text-lg md:text-xl lg:text-xl ${descClass ? descClass : ""}`}
                    >
                        {desc}
                    </span>
                )}
            </div>

            {actions}


            {
                button && (


                    <button
                        onClick={onClick}
                        className="text-primary cursor-pointer lg:hover:bg-primary/10 flex items-center gap-x-1 rounded-lg text-xs transition-colors md:text-sm lg:py-3.5 lg:px-5"
                        type="button">

                        <Plus
                            className="xs:size-4 size-2.5 md:size-5"
                            size={20}
                        />

                        {button}
                    </button>

                )
            }
            {link && (
                <Link
                    className="text-primary lg:hover:bg-primary/10 flex items-center gap-x-1 rounded-lg text-xs transition-colors md:text-sm lg:py-3.5 lg:px-5"
                    href={href}
                >
                    <Plus
                        className="xs:size-4 size-2.5 md:size-5"
                        size={20}
                    />
                    {link}
                </Link>
            )}
        </div>
    );
};

export default DashboardHeaderSection;
