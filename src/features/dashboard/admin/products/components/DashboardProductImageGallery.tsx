"use client";
import Image from "next/image";
import { Archive, FileEdit, Globe, PackageX } from "lucide-react";
import { Product } from "@/features/dashboard/admin/products/types/poroduct.type";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/thumbs";
import { useState } from "react";

type DashboardProductImageGallery = {
    product: Product;
}

const DashboardProductImageGallery = ({ product }: DashboardProductImageGallery) => {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
    const isAvailable = product.stock > 0;
    const status = product.status;

    return (
        <div className="border-border-strong top-3 space-y-3 rounded-xl border p-3 md:sticky h-fit">

            {/* Main Slider */}
            <Swiper
                modules={[Thumbs]}
                thumbs={{
                    swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
                }}
                className="w-full rounded-lg relative"
            >
                {product.images.map((image, index) => (
                    <SwiperSlide key={image.fileId || index}>
                        <div className="relative h-80 w-full rounded-lg border border-border-default flex-center">
                            <Image
                                width={300}
                                height={300}
                                src={image.url}
                                alt={`${product.title} - تصویر ${index + 1}`}
                                className="object-cover text-sm"
                            />
                        </div>
                    </SwiperSlide>
                ))}


                {

                    !isAvailable ? (
                        <span
                            className="absolute select-none flex items-center gap-x-2 top-2 right-2 rounded-full px-2 py-1.5 text-xs bg-red-500/10 text-red-500 line-clamp-1">
                                        <PackageX size={18} />
                                        ناموجود
                                    </span>
                    ) : status === "published" ? (
                        <span
                            className="absolute select-none flex items-center gap-x-2 top-2 right-2 rounded-full px-2 py-1.5 text-xs bg-emerald-500/10 text-emerald-500 line-clamp-1">
                                        <Globe size={18} />
                                        منتشر شده
                                    </span>
                    ) : status === "draft" ? (
                        <span
                            className="absolute select-none flex items-center gap-x-2 top-2 right-2 rounded-full px-2 py-1.5 text-xs bg-zinc-500/10 text-zinc-600 line-clamp-1">
                                        <FileEdit size={18} />
                                        پیش نویس
                                    </span>
                    ) : (
                        <span
                            className="absolute select-none flex items-center gap-x-2 top-2 right-2 rounded-full px-2 py-1.5 text-xs bg-amber-500/10 text-amber-500 line-clamp-1">
                                        <Archive size={18} />
                                        آرشیو شده
                                    </span>
                    )

                }
            </Swiper>

            {/* Thumbnail Slider */}
            <Swiper
                onSwiper={setThumbsSwiper}
                modules={[Thumbs]}
                spaceBetween={8}
                slidesPerView="auto"
                watchSlidesProgress
                className="w-full"
            >
                {product.images.map((image, index) => (
                    <SwiperSlide
                        key={image.fileId || index}
                        className="!w-20 [&.swiper-slide-thumb-active>div]:border-primary transition-colors">
                        <div className="size-20 overflow-hidden rounded-lg border border-border-default cursor-pointer">
                            <Image
                                width={80}
                                height={80}
                                src={image.url}
                                alt={`${product.title} - تصویر ${index + 1}`}
                                className="size-full object-cover"
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

        </div>
    );
};

export default DashboardProductImageGallery;