import Hero from "@/features/home/components/Hero";
import Section from "@/components/sections/Section";
import ProductGrid from "@/features/product/components/ProductGrid/ProductGrid";
import CategoriesSection from "@/components/sections/CategoriesSection";
import ProductCarouselSection from "@/features/product/components/ProductCarousel/ProductCarouselSection";
import BlogCardSection from "@/features/blog/components/BlogSection/BlogCardSection";
import StoreBenefits from "@/features/home/components/StoreBenefits/StoreBenefits";
import SeoSection from "@/features/home/components/SeoSection/SeoSection";

const Page = () => {
    return (
        <>
            <Hero />

            <Section
                title="جدیدترین محصولات"
                desc="فرآوری شده از دانه قهوه"
                link="مشاهده همه محصولات"
                href="/shop"
            >
                <ProductGrid />
            </Section>

            <Section title="دسته‌بندی محصولات" desc="قهوه، به سبک سلیقه تو">
                <CategoriesSection />
            </Section>

            <ProductCarouselSection />

            <Section
                title="مطالب خواندنی"
                desc="خواندنی‌هایی درباره دنیای قهوه"
                link="مشاهده همه مطالب"
                href="/blog"
            >
                <BlogCardSection />
            </Section>

            <Section>

                <StoreBenefits/>

            </Section>

            <Section>

                <SeoSection/>

            </Section>
        </>
    );
};

export default Page;
