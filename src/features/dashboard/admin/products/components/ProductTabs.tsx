"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, ListChecks, MessageSquare, History, Plus, Minus } from "lucide-react";
import { Product } from "@/features/dashboard/admin/products/types/poroduct.type";

type Tab = "details" | "features" | "reviews" | "history";

type ProductTabsProps = {
    product: Product
}

const tabs = [
    { id: "details", label: "جزئیات", icon: FileText },
    { id: "features", label: "ویژگی‌ها", icon: ListChecks },
    { id: "reviews", label: "نظرات", icon: MessageSquare },
    { id: "history", label: "تغییرات", icon: History },
] as const;

const ProductTabs = ({product}: ProductTabsProps) => {

    const [activeTab, setActiveTab] = useState<Tab>("details");
    const contentRef = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        if (contentRef.current) {
            setShowButton(contentRef.current.scrollHeight > 400);
        }
    }, [activeTab, product]);

    return (
        <div className="mt-10 flex flex-col gap-1.5">
            <div className="grid grid-cols-4 gap-x-2.5 ">

                {
                    tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-3 py-2 rounded-lg border text-sm select-none flex-1 flex-center gap-x-2 transition-colors ${
                                    activeTab === tab.id
                                        ? "border-primary bg-primary/10 text-primary"
                                        : "flex-1 border-border-default hover:bg-border-subtle"
                                }`}>

                                <Icon className="hidden md:block" size={16} />

                                {tab.label}

                            </button>
                        )
                    })
                }
            </div>

            <div className={`relative border border-border-default rounded-lg px-4 py-3.5 text-sm`}>

                <div ref={contentRef} className={`${isOpen ? "max-h-1000" : "max-h-100 overflow-hidden"}`}>

                    {
                        activeTab === "details" && (
                            <>
                                <h3 className="font-bold mb-3">توضیحات محصول</h3>
                                <p className="text-sm leading-6.5">
                                    {product.description}
                                    قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.قهوه کلمبیا با طعم متعادل و عطر دلنشین خود برای افرادی مناسب است که به دنبال تجربه‌ای لطیف و خوش‌نوش هستند. این محصول برای دم‌آوری دمی و اسپرسو قابل استفاده است.
                                </p>
                            </>
                        )
                    }

                    {activeTab === "features" && (
                        <>
                            <h3 className="font-bold mb-3">ویژگی‌های محصول</h3>
                            {/* Product attributes */}
                        </>
                    )}

                    {activeTab === "reviews" && (
                        <>
                            <h3 className="font-bold mb-3">نظرات کاربران</h3>
                            {/* Product reviews */}
                        </>
                    )}

                    {activeTab === "history" && (
                        <>
                            <h3 className="font-bold mb-3">تاریخچه تغییرات</h3>
                            {/* Product history */}
                        </>
                    )}
                </div>

                {
                    showButton && !isOpen && (
                        <div className="absolute w-full h-1/3 bg-linear-to-t left-0 bottom-0 from-bg-surface to transparent rounded-lg"></div>

                    )
                }

                {showButton && (
                    <button onClick={() => setIsOpen((prev) => !prev)} className="absolute bottom-0 left-0 right-0 translate-y-3.5 mx-auto size-8 bg-bg-surface rounded-lg border border-border-default flex-center">

                        {
                            isOpen ? (
                                <Minus size={20}/>
                            ): (
                                <Plus size={20}/>
                            )
                        }

                    </button>
                )}


            </div>





        </div>

    );
};

export default ProductTabs;