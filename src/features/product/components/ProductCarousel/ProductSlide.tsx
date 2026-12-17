"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

import ProductCard from "@/features/product/components/ProductCard";

import "swiper/css";
import { Product } from "@/features/dashboard/admin/products/types/poroduct.type";

type ProductSlideProps = {
    onSwiper: (swiper: SwiperType) => void;
    products: Product[];
};

const ProductSlide = ({ onSwiper, products }: ProductSlideProps) => {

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
            {
                products.map((product) => (
                    <SwiperSlide key={product.id}>
                        <ProductCard product={product} />
                    </SwiperSlide>
                ))
            }

        </Swiper>
    );
};

export default ProductSlide;
