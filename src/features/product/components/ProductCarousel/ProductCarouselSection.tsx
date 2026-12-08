"use client";

import { useState } from "react";
import type { Swiper as SwiperType } from "swiper";

import Section from "@/components/sections/Section";
import ProductSlide from "./ProductSlide";
import CarouselButton from "./CarouselButton";

const ProductCarouselSection = () => {
    const [swiper, setSwiper] = useState<SwiperType | null>(null);

    return (
        <Section
            title="محصولات پرفروش"
            desc="پیشنهاد قهوه‌خورها ..."
            actions={<CarouselButton swiper={swiper} />}
        >
            <ProductSlide onSwiper={setSwiper} />
        </Section>
    );
};

export default ProductCarouselSection;
