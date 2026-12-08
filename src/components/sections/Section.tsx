import HeroSection from "@/components/sections/HeroSection";
import { ReactNode } from "react";


type SectionProps = {
    children?: ReactNode;
    className?: string;
}

const Section = ({children, className}: SectionProps) => {
    return (
        <section className={`mt-8 lg:mt-20 text-foreground ${className}`}>
            <div className="container">
                <HeroSection
                    title="جدیدترین محصولات"
                    link="مشاهده همه محصولات"
                    href="/shop"
                    desc="پیشنهاد قهوه خور ها ..."
                />

                {children}
            </div>
        </section>
    );
};

export default Section;