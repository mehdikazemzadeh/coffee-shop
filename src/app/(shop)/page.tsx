import Hero from "@/features/home/components/Hero";
import Section from "@/components/sections/Section";
import ProductGrid from "@/features/product/components/ProductGrid/ProductGrid";
import CategoriesSection from "@/components/sections/CategoriesSection";
import ProductSlide from "@/features/product/components/ProductCarousel/ProductSlide";
import CarouselButton from "@/features/product/components/ProductCarousel/CarouselButton";
import ProductCarouselSection from "@/features/product/components/ProductCarousel/ProductCarouselSection";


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

            <ProductCarouselSection/>
        </>
    );
};

export default Page;
