"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, ListChecks, MessageSquare, History, Plus, Minus, Eye } from "lucide-react";
import { Product } from "@/features/dashboard/admin/products/types/poroduct.type";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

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

                {/*<div ref={contentRef} className={`${isOpen ? "max-h-1000" : "max-h-100 overflow-hidden"}`}>*/}

                {/*    {*/}
                {/*        activeTab === "details" && (*/}
                {/*            <>*/}
                {/*                <h3 className="font-bold mb-3">توضیحات محصول</h3>*/}

                {/*                <p className="text-sm leading-6.5">*/}
                {/*                    {product.description}*/}
                {/*                </p>*/}
                {/*            </>*/}
                {/*        )*/}
                {/*    }*/}

                {/*    {activeTab === "features" && (*/}
                {/*        <>*/}
                {/*            <h3 className="font-bold mb-3">ویژگی‌های محصول</h3>*/}
                {/*            /!* Product attributes *!/*/}
                {/*            <div className="grid grid-cols-1">*/}
                {/*                {*/}
                {/*                    product.attributes.map((attribute, index) => (*/}
                {/*                        <div key={index} className="flex-between py-4 border-t border-border-subtle">*/}
                {/*                            <span className="text-sm select-none">{attribute.name}</span>*/}
                {/*                            <span className="font-medium">{attribute.value}</span>*/}
                {/*                        </div>*/}
                {/*                    ))*/}
                {/*                }*/}
                {/*            </div>*/}
                {/*        </>*/}
                {/*    )}*/}

                {/*    {activeTab === "reviews" && (*/}
                {/*        <>*/}
                {/*            <h3 className="font-bold mb-3">نظرات کاربران</h3>*/}
                {/*            /!* Product reviews *!/*/}
                {/*            <div className="flex flex-col gap-y-4">*/}

                {/*                <div className="border border-border-default p-3 rounded-lg">*/}
                {/*                    */}
                {/*                    <div className="mb-4 pb-4 border-b border-b-border-subtle flex-between">*/}
                {/*                        <div className="flex items-center gap-x-2.5">*/}
                {/*                            <div className="size-10 bg-primary rounded-full flex-center select-none">م ک</div>*/}
                {/*                            <div className="flex flex-col gap-y-1.5 text-xs">*/}
                {/*                                <span className="truncate font-medium">مهدی کاظم زاده</span>*/}
                {/*                                <time className="">{product.createdAt?.toLocaleDateString("fa-IR")}</time>*/}
                {/*                            </div>*/}
                {/*                        </div>*/}
                {/*                        */}
                {/*                        <Link aria-label="view-product" href={`/products/${product.slug}`} className="size-9 rounded-lg flex-center border border-border-default hover:bg-border-subtle transition-colors active:scale-95">*/}

                {/*                            <Eye size={18}/>*/}

                {/*                        </Link>*/}
                {/*                    </div>*/}

                {/*                    <div className="">*/}
                {/*                        <p className="text-sm">{product.description}</p>*/}
                {/*                    </div>*/}


                {/*                </div>*/}

                {/*            </div>*/}
                {/*        </>*/}
                {/*    )}*/}

                {/*    {activeTab === "history" && (*/}
                {/*        <>*/}
                {/*            <h3 className="font-bold mb-3">تاریخچه تغییرات</h3>*/}
                {/*            /!* Product history *!/*/}
                {/*        </>*/}
                {/*    )}*/}
                {/*</div>*/}

                <div ref={contentRef} className={`relative overflow-hidden ${isOpen ? "max-h-1000" : "max-h-100 overflow-hidden"}`}>

                    <AnimatePresence mode="popLayout" initial={false}>

                        <motion.div
                            key={activeTab}
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{
                                duration: 0.35,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="w-full"
                        >

                            {
                                activeTab === "details" && (
                                    <>
                                        <h3 className="font-bold mb-3">توضیحات محصول</h3>

                                        <p className="text-sm leading-6.5">
                                            {product.description}
                                        </p>
                                    </>
                                )
                            }

                            {activeTab === "features" && (
                                <>
                                    <h3 className="font-bold mb-3">ویژگی‌های محصول</h3>
                                    {/* Product attributes */}
                                    <div className="grid grid-cols-1">
                                        {
                                            product.attributes.map((attribute, index) => (
                                                <div key={index} className="flex-between py-4 border-t border-border-subtle">
                                                    <span className="text-sm select-none">{attribute.name}</span>
                                                    <span className="font-medium">{attribute.value}</span>
                                                </div>
                                            ))
                                        }
                                    </div>
                                </>
                            )}

                            {activeTab === "reviews" && (
                                <>
                                    <h3 className="font-bold mb-3">نظرات کاربران</h3>
                                    {/* Product reviews */}
                                    <div className="flex flex-col gap-y-4">

                                        <div className="border border-border-default p-3 rounded-lg">

                                            <div className="mb-4 pb-4 border-b border-b-border-subtle flex-between">
                                                <div className="flex items-center gap-x-2.5">
                                                    <div className="size-10 bg-primary rounded-full flex-center select-none">م ک</div>
                                                    <div className="flex flex-col gap-y-1.5 text-xs">
                                                        <span className="truncate font-medium">مهدی کاظم زاده</span>
                                                        <time className="">{product.createdAt?.toLocaleDateString("fa-IR")}</time>
                                                    </div>
                                                </div>

                                                <Link aria-label="view-product" href={`/products/${product.slug}`} className="size-9 rounded-lg flex-center border border-border-default hover:bg-border-subtle transition-colors active:scale-95">

                                                    <Eye size={18}/>

                                                </Link>
                                            </div>

                                            <div className="">
                                                <p className="text-sm">{product.description}</p>
                                            </div>


                                        </div>

                                    </div>
                                </>
                            )}

                            {activeTab === "history" && (
                                <>
                                    <h3 className="font-bold mb-3">تاریخچه تغییرات</h3>
                                    {/* Product history */}
                                </>
                            )}

                        </motion.div>

                    </AnimatePresence>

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