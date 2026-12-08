import Link from "next/link";
import { ChevronLeftIcon } from "lucide-react";

type SectionTitleProps = {
    title: string
    desc?: string;

} & (
    {
        link: string,
        href: string
    } |
    {
        link: never,
        href: string
    }
    )

const HeroSection = ({ title, desc, link, href }: SectionTitleProps) => {
    return (
        <div className="flex items-end justify-between text-foreground mb-5 md:mb-12">
            <div className="space-y-0.5 md:space-y-1.5">
                <h2 className="font-display text-2xl lg:text-4xl font-medium">
                    {title}
                </h2>

                {desc && (
                    <span className="font-display text-md sm:text-lg md:text-xl lg:text-2xl font-light">

                        {desc}
                    </span>
                )}
            </div>
            {link && (
                <Link
                    className="text-primary hover:bg-primary/10 flex items-center gap-x-1 rounded-lg p-3 text-xs md:text-sm transition-colors"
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