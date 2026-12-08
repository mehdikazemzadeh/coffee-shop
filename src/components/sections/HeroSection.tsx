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
        <div className="flex-between text-foreground mb-12">
            <div className="space-y-1.5">
                <h2 className="font-display text-4xl font-medium">
                    {title}
                </h2>

                {desc && (
                    <span className="font-display text-xl font-light">

                        {desc}
                    </span>
                )}
            </div>
            {link && (
                <Link
                    className="text-primary hover:bg-primary/10 flex items-center gap-x-1 rounded-lg p-3 text-sm transition-colors"
                    href={href}
                >
                    مشاهده همه محصولات
                    <ChevronLeftIcon size={20} />
                </Link>
            )}
        </div>
    );
};

export default HeroSection;