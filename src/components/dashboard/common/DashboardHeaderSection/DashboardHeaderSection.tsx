import Link from "next/link";
import { LucideIcon, Plus } from "lucide-react";
import React, { ReactNode } from "react";
import DashboardHeaderSectionButton from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSectionButton";

export type SectionTitleProps = {
    title?: string;
    desc?: string;
    actions?: ReactNode;
    className?: string;
    titleClass?: string;
    descClass?: string;
    buttonTitle?: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    linkClassName?: string;
    linkIcon?: LucideIcon;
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
    buttonTitle,
    onClick,
    linkClassName = "",
    linkIcon,
}: SectionTitleProps) => {

    const Icon = linkIcon ?? Plus

    return (
        <div
            className={`text-foreground mb-5 flex select-none items-center justify-between md:mb-8 ${className ? className : ""}`}
        >
            <div className="space-y-0.5 md:space-y-1.5">
                <h2
                    className={`font-display text-xl font-semibold lg:text-xl ${titleClass ? titleClass : ""}`}
                >
                    {title}
                </h2>

                {desc && (
                    <span
                        className={`font-display text-md hidden font-light sm:text-lg md:block md:text-xl lg:text-xl ${descClass ? descClass : ""}`}
                    >
                        {desc}
                    </span>
                )}
            </div>

            {actions}

            {buttonTitle && (
                <DashboardHeaderSectionButton
                    onClick={onClick}
                    buttonTitle={buttonTitle}
                />
            )}
            {link && (
                <Link
                    className={`text-primary lg:hover:bg-primary/10 flex items-center gap-x-1 rounded-lg text-xs transition-colors md:text-sm lg:px-5 lg:py-3.5 ${linkClassName}`}
                    href={href}
                >

                    <Icon className="xs:size-4 size-2.5 md:size-5" size={20} />

                    {link}
                </Link>
            )}
        </div>
    );
};

export default DashboardHeaderSection;
