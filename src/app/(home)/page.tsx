import Hero from "@/features/home/components/Hero/Hero";
import Section from "@/components/sections/Section";
import ProductGrid from "@/features/product/components/ProductGrid/ProductGrid";
import CategoriesSection from "@/components/sections/CategoriesSection";
import ProductCarouselSection from "@/features/product/components/ProductCarousel/ProductCarouselSection";
import BlogCardSection from "@/features/blog/components/BlogSection/BlogCardSection";
import StoreBenefits from "@/features/home/components/StoreBenefits/StoreBenefits";
import SeoSection from "@/features/home/components/SeoSection/SeoSection";
import MainBgSvg from "@/features/home/components/Hero/MainBgSvg";

const Page = () => {
    return (
        <>
            <Hero />
            <main className="relative isolate sm:mt-20 lg:mt-48">
                <MainBgSvg />

                <div className="relative z-10">
                    <Section
                        title="جدیدترین محصولات"
                        desc="فرآوری شده از دانه قهوه"
                        link="مشاهده همه محصولات"
                        href="/shop"
                    >
                        <ProductGrid />
                    </Section>

                    <Section
                        title="دسته‌بندی محصولات"
                        desc="قهوه، به سبک سلیقه تو"
                    >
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
                        <StoreBenefits />
                    </Section>

                    <Section>
                        <SeoSection />
                    </Section>
                </div>
            </main>
        </>
    );
};

export default Page;
