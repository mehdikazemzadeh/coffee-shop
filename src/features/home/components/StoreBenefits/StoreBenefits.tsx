import Coffee from "@/components/svgs/services/Coffee";
import Support from "@/components/svgs/services/Support";
import ExpressDelivery from "@/components/svgs/services/ExpressDelivery";
import Pitcher from "@/components/svgs/services/Pitcher";
import { ComponentType, SVGProps } from "react";

type StoreBenefitsType = {
    id: number;
    title: string;
    description: string;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const storeBenefitsItems: StoreBenefitsType[] = [
    {
        id: 1,
        title: "پشتیبانی شبانه روزی",
        description: "7 روز هفته ، 24 ساعته",
        icon: Support,
    },
    {
        id: 2,
        title: "امکان تحویل اکسپرس",
        description: "ارسال بسته با سرعت باد",
        icon: ExpressDelivery,
    },
    {
        id: 3,
        title: "رست تخصصی",
        description: "تازه برشته شده و با کیفیت",
        icon: Coffee,
    },
    {
        id: 4,
        title: "اکسسوری قهوه",
        description: "وسایل و ادوات دم آوری",
        icon: Pitcher,
    },
];


const StoreBenefits = () => {
    return (
        <div className="relative flex items-center justify-evenly lg:justify-between flex-wrap gap-11">
            {storeBenefitsItems.map((storeBenefit: StoreBenefitsType) => {

                const Icon = storeBenefit.icon;
                return (
                    <div
                        key={storeBenefit.id}
                        className="flex flex-col md:flex-row items-center gap-4"
                    >
                            <Icon/>


                        
                        
                        <div className="space-y-4">
                            <h4 className="text-sm md:text-base text-center md:text-right lg:text-lg font-semibold">
                                {storeBenefit.title}
                            </h4>
                            <span className="text-xs md:text-sm text-center">
                                {storeBenefit.description}
                            </span>
                        </div>
                    </div>
                );
            })}
            
            <span className="block sm:hidden md:block lg:hidden absolute h-px bg-border-strong rounded-full w-full"></span>
            <span className="block sm:hidden md:block lg:hidden mx-auto md:right-0 md:left-0 absolute w-px bg-border-strong rounded-full h-full"></span>
        </div>
    );
};

export default StoreBenefits;