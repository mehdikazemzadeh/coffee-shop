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
            loop
            breakpoints={{
                0: {
                    slidesPerView: 2,
                    spaceBetween: 14,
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
                    spaceBetween: 12,
                },
                1152: {
                    slidesPerView: 4,
                    spaceBetween: 16,
                },
                1280: {
                    slidesPerView: 4,
                    spaceBetween: 20,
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
