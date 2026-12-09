"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";

type Props = {
    swiper: SwiperType | null;
};

const CarouselButton = ({ swiper }: Props) => {
    return (
        <div className="flex items-center gap-3">
            <button
                type="button"
                onClick={() => swiper?.slidePrev()}
                className="flex-center bg-bg-surface size-12 cursor-pointer rounded-full transition-colors hover:bg-gray-300 hover:text-[#27272a] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="محصول قبلی"
            >
                <ChevronRight size={24} />
            </button>

            <button
                type="button"
                onClick={() => swiper?.slideNext()}
                className="flex-center bg-bg-surface size-12 cursor-pointer rounded-full transition-colors hover:bg-gray-300 hover:text-[#27272a] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="محصول بعدی"
            >
                <ChevronLeft size={24} />
            </button>
        </div>
    );
};

export default CarouselButton;
