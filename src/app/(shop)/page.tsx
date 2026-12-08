import Hero from "@/features/home/components/Hero"
import Section from "@/components/sections/Section";
import ProductGrid from "@/features/product/components/ProductGrid/ProductGrid";

const Page = () => {
    return (
        <>
            <Hero />

            <Section>
                <ProductGrid/>
            </Section>
        </>
    );
};

export default Page;