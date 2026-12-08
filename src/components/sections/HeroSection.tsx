import Link from "next/link";
import { ChevronLeftIcon } from "lucide-react";
import { ReactNode } from "react";

export type SectionTitleProps = {
    title: string;
    desc?: string;
    actions?: ReactNode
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

const HeroSection = ({ title, desc, link, href, actions }: SectionTitleProps) => {
    return (
        <div className="text-foreground mb-5 flex items-end justify-between md:mb-12">
            <div className="space-y-0.5 md:space-y-1.5">
                <h2 className="font-display text-2xl font-medium lg:text-4xl">
                    {title}
                </h2>

                {desc && (
                    <span className="font-display text-md font-light sm:text-lg md:text-xl lg:text-2xl">
                        {desc}
                    </span>
                )}
            </div>

            <div className="flex items-center gap-3">{actions}</div>

            {link && (
                <Link
                    className="text-primary hover:bg-primary/10 flex items-center gap-x-1 rounded-lg p-3 text-xs transition-colors md:text-sm"
                    href={href}
                >
                    {link}
                    <ChevronLeftIcon className="size-4 md:size-5" size={20} />
                </Link>
            )}
        </div>
    );
};

export default HeroSection;
