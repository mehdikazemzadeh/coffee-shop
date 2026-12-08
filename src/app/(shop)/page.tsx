import Hero from "@/features/home/components/Hero"
import Section from "@/components/sections/Section";
import ProductCard from "@/features/product/components/ProductCard";

const Page = () => {
    return (
        <>
            <Hero />

            <Section>
                {Array.from({ length: 8 }).map((_, index) => (
                    <ProductCard key={index} />
                ))}
            </Section>
        </>
    );
};

export default Page;