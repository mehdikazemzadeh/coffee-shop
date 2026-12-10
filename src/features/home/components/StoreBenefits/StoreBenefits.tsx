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
        <div className="relative flex flex-wrap items-center justify-evenly gap-11 lg:justify-between">
            {storeBenefitsItems.map((storeBenefit: StoreBenefitsType) => {
                const Icon = storeBenefit.icon;
                return (
                    <div
                        key={storeBenefit.id}
                        className="flex flex-col items-center gap-4 md:flex-row"
                    >
                        <Icon />

                        <div className="space-y-4">
                            <h4 className="text-center text-sm font-semibold md:text-right md:text-base lg:text-lg">
                                {storeBenefit.title}
                            </h4>
                            <span className="text-center text-xs md:text-sm">
                                {storeBenefit.description}
                            </span>
                        </div>
                    </div>
                );
            })}

            <span className="bg-border-strong absolute block h-px w-full rounded-full sm:hidden md:block lg:hidden"></span>
            <span className="bg-border-strong absolute mx-auto block h-full w-px rounded-full sm:hidden md:right-0 md:left-0 md:block lg:hidden"></span>
        </div>
    );
};

export default StoreBenefits;
