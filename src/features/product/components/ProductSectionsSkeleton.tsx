import Section from "@/components/sections/Section";
import ProductGridSkeleton from "./ProductGrid/ProductGridSkeleton";
import ProductCarouselSkeleton from "./ProductCarousel/ProductCarouselSkeleton";
import CategoriesSectionSkeleton from "@/features/home/components/CategoriesSectionSkeleton";

const ProductSectionsSkeleton = () => {
    return (
        <>
            <Section
                title="جدیدترین محصولات"
                desc="فرآوری شده از دانه قهوه"
                link="مشاهده همه محصولات"
                href="/shop"
            >
                <ProductGridSkeleton />
            </Section>

            <Section
                title="دسته‌بندی محصولات"
                desc="قهوه، به سبک سلیقه تو"
            >
                <CategoriesSectionSkeleton />
            </Section>

            <Section
                title="محصولات پرفروش"
                desc="پیشنهاد قهوه‌خورها ..."
                actions={
                    <div className="flex animate-pulse gap-2">
                        <div className="h-10 w-10 rounded-full bg-muted" />
                        <div className="h-10 w-10 rounded-full bg-muted" />
                    </div>
                }
            >
                <ProductCarouselSkeleton />
            </Section>
        </>
    );
};

export default ProductSectionsSkeleton;