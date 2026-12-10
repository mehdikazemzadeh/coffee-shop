import Link from "next/link";
import { ChevronLeftIcon } from "lucide-react";
import { ReactNode } from "react";

export type SectionTitleProps = {
    title?: string;
    desc?: string;
    actions?: ReactNode;
    className?: string;
    titleClass?: string;
    descClass?: string;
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

const HeroSection = ({
                         title,
                         desc,
                         link,
                         href,
                         actions,
                         className,
                         titleClass,
                        descClass,
                     }: SectionTitleProps) => {
    return (
        <div
            className={`text-foreground mb-5 flex items-end justify-between md:mb-12 ${className ? className : ""}`}
        >
            <div className="space-y-0.5 md:space-y-1.5">
                <h2 className={`font-display text-2xl font-medium md:text-3xl lg:text-5xl ${titleClass ? titleClass : ""}`}>
                    {title}
                </h2>

                {desc && (
                    <span className={`font-display text-md font-light sm:text-lg md:text-xl lg:text-2xl ${descClass ? descClass : ""}`}>
                        {desc}
                    </span>
                )}
            </div>

            {actions}

            {link && (
                <Link
                    className="text-primary lg:hover:bg-primary/10 flex items-center gap-x-1 rounded-lg text-xs transition-colors md:text-sm lg:p-3"
                    href={href}
                >
                    {link}
                    <ChevronLeftIcon
                        className="xs:size-4 size-2.5 md:size-5"
                        size={20}
                    />
                </Link>
            )}
        </div>
    );
};

export default HeroSection;
