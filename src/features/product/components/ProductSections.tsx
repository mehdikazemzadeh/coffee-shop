import { getPublishedProducts } from "@/features/dashboard/admin/products/data/product";
import Section from "@/components/sections/Section";
import ProductGrid from "@/features/product/components/ProductGrid/ProductGrid";
import CategoriesSection from "@/components/sections/CategoriesSection";
import ProductCarouselSection from "@/features/product/components/ProductCarousel/ProductCarouselSection";

const ProductSections = async () => {

    const products = await getPublishedProducts()


    return (
        <>
            <Section
                title="جدیدترین محصولات"
                desc="فرآوری شده از دانه قهوه"
                link="مشاهده همه محصولات"
                href="/shop"
            >
                <ProductGrid products={products} />
            </Section>

            <Section
                title="دسته‌بندی محصولات"
                desc="قهوه، به سبک سلیقه تو"
            >
                <CategoriesSection />
            </Section>

            <ProductCarouselSection products={products} />
        </>
    );
};

export default ProductSections;