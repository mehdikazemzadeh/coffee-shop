"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

import ProductCard from "@/features/product/components/ProductCard";

import "swiper/css";

type ProductSlideProps = {
    onSwiper: (swiper: SwiperType) => void;
};

const ProductSlide = ({ onSwiper }: ProductSlideProps) => {
    return (
        <Swiper
            onSwiper={onSwiper}
            spaceBetween={16}
            slidesPerView={4}
            loop
            breakpoints={{
                0: {
                    slidesPerView: 1.5,
                    spaceBetween: 12,
                },
                640: {
                    slidesPerView: 2,
                    spaceBetween: 12,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 12,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 16,
                },
            }}
            dir="rtl"
        >
            {Array.from({ length: 8 }).map((_, index) => (
                <SwiperSlide key={index}>
                    <ProductCard />
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

export default ProductSlide;
