import { CircleLetterC, Heart } from "lucide-react";

const FooterBottom = () => {
    return (
        <div className="mt-8 flex w-full flex-col flex-wrap justify-between gap-4 rounded-lg bg-white/10 p-4 text-xs font-medium text-white sm:mt-15 sm:text-sm md:flex-row md:items-center">
            <span className="flex items-center gap-x-2.5">
                <CircleLetterC size={18} />
                <span>
                    کلیه حقوق مادی و معنوی وب‌سایت متعلق به برند{" "}
                    <span className="text-orange-300">Coffee</span> است.
                </span>
            </span>

            <span
                dir="ltr"
                className="flex items-center gap-x-2.5 font-[Arial,sans-serif] tracking-wide"
            >
                Built pixel by pixel by Mehdi
                <Heart
                    className="text-orange-300"
                    fill="currentColor"
                    size={16}
                />
            </span>
        </div>
    );
};

export default FooterBottom;
