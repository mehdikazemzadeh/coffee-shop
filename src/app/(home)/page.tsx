import Hero from "@/features/home/components/Hero/Hero";
import Section from "@/components/sections/Section";
import BlogCardSection from "@/features/blog/components/BlogSection/BlogCardSection";
import StoreBenefits from "@/features/home/components/StoreBenefits/StoreBenefits";
import SeoSection from "@/features/home/components/SeoSection/SeoSection";
import MainBgSvg from "@/features/home/components/Hero/MainBgSvg";
import { Suspense } from "react";
import ProductSections from "@/features/product/components/ProductSections";
import ProductSectionsSkeleton from "@/features/product/components/ProductSectionsSkeleton";

const Page = async () => {

    return (
        <>
            <Hero />
            <main className="relative isolate sm:mt-20 lg:mt-48">
                <MainBgSvg />

                <div className="relative z-10">

                    <Suspense
                        fallback={<ProductSectionsSkeleton/>}
                    >
                        <ProductSections />
                    </Suspense>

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
