import HeroSection from "@/components/sections/HeroSection";
import { ReactNode } from "react";


type SectionProps = {
    children?: ReactNode;
    className?: string;
    title: string;
    desc?: string;
} & ({ link: string; href: string } | { link?: never; href?: never });
const Section = ({ children, className, title, link, href, desc }: SectionProps) => {
    return (
        <section className={`text-foreground mt-8 lg:mt-20 ${className ?? ""}`}>
            <div className="container">
                {link && href && (
                    <HeroSection
                        title={title}
                        link={link}
                        href={href}
                        desc={desc}
                    />
                )}

                {!link && !href && <HeroSection title={title} desc={desc} />}

                {children}
            </div>
        </section>
    );
};

export default Section;
