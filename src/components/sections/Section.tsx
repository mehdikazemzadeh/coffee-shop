import HeroSection, {
    SectionTitleProps,
} from "@/components/sections/HeroSection";
import { ReactNode } from "react";

type SectionProps = SectionTitleProps & {
    children?: ReactNode;
    className?: string;
    renderActions?: () => ReactNode;
};
const Section = ({
    children,
    className,
    title,
    link,
    href,
    desc,
    actions,
    renderActions,
}: SectionProps) => {
    return (
        <section className={`text-foreground mt-8 lg:mt-28 ${className ?? ""}`}>
            <div className="container">
                {link && href && (
                    <HeroSection
                        title={title}
                        link={link}
                        href={href}
                        desc={desc}
                    />
                )}
                {renderActions?.()}

                {!link && !href && (
                    <HeroSection title={title} desc={desc} actions={actions} />
                )}

                {children}
            </div>
        </section>
    );
};

export default Section;
