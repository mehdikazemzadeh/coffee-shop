import Image from "next/image";
import CurveSvg from "@/components/svgs/CurveSvg";
import { ChevronDown } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative mx-auto w-full select-none">
            <Image
                className="hidden h-auto w-full md:block"
                src="/images/HeaderBgDesktop.webp"
                alt="بنر اصلی فروشگاه Golden Coffee"
                width={1920}
                height={905}
                priority
            />
            <Image
                className="block md:hidden h-auto w-full"
                src="/images/headerBgMobile.webp"
                alt="بنر اصلی فروشگاه Golden Coffee"
                width={1920}
                height={905}
                priority
            />

            <CurveSvg className="hidden md:block text-background absolute inset-x-0 bottom-0 mx-auto" />

            <div className="hidden md:flex-center text-foreground absolute inset-x-0 bottom-0 mx-auto size-7.5 translate-y-4 rounded-full border-3 border-orange-300">
                <ChevronDown size={20} />
            </div>

            <div className="absolute inset-x-0 bottom-0 h-25 overflow-hidden hidden md:blockhidden md:block ">
                <div className="absolute inset-x-0 top-0 flex -translate-y-0 items-center justify-center">
                    <div className="flex size-51 items-center justify-center rounded-full border border-white/25">
                        <div className="flex size-36.5 items-center justify-center rounded-full border border-white/50">
                            <div className="size-24 rounded-full border border-white/80" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
