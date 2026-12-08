"use client";

import { useState } from "react";
import { Store, ChevronDown } from "lucide-react";
import Link from "next/link";

type SubCategory = {
    id: number;
    label: string;
    slug: string;
};

type Category = {
    id: number;
    label: string;
    slug: string;
    subCategories: SubCategory[];
};

const categories: Category[] = [
    {
        id: 1,
        label: "قهوه",
        slug: "coffee",
        subCategories: [
            { id: 1, label: "قهوه اسپرسو", slug: "espresso" },
            { id: 2, label: "قهوه ترک", slug: "turkish" },
            { id: 3, label: "قهوه فرانسه", slug: "french" },
            { id: 4, label: "قهوه فوری", slug: "instant" },
        ],
    },
    {
        id: 2,
        label: "دستگاه قهوه‌ساز",
        slug: "coffee-makers",
        subCategories: [
            { id: 5, label: "اسپرسوساز", slug: "espresso-makers" },
            { id: 6, label: "قهوه‌ساز فیلتری", slug: "filter-coffee-makers" },
        ],
    },
    {
        id: 3,
        label: "آسیاب قهوه",
        slug: "coffee-grinders",
        subCategories: [
            { id: 7, label: "آسیاب دستی", slug: "manual-grinders" },
            { id: 8, label: "آسیاب برقی", slug: "electric-grinders" },
        ],
    },
    {
        id: 4,
        label: "لوازم جانبی",
        slug: "accessories",
        subCategories: [
            { id: 9, label: "تمپر", slug: "tamper" },
            { id: 10, label: "فیلتر قهوه", slug: "coffee-filters" },
        ],
    },
];

type Props = {
    onNavigate: () => void;
};

const MobileShopAccordion = ({ onNavigate }: Props) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState<number | null>(null);

    return (
        <div>
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                className="flex w-full items-center gap-x-2 px-2.5 py-3"
                aria-expanded={isOpen}
            >
                <Store size={22} />
                فروشگاه
                <ChevronDown
                    size={22}
                    className={`mr-auto transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                    }`}
                />
            </button>

            {isOpen && (
                <div className="mr-8 flex flex-col">
                    {categories.map((category) => {
                        const isActive = activeCategory === category.id;

                        return (
                            <div key={category.id}>
                                <button
                                    onClick={() =>
                                        setActiveCategory(
                                            isActive ? null : category.id,
                                        )
                                    }
                                    className="flex w-full items-center justify-between py-3 text-sm"
                                    aria-expanded={isActive}
                                >
                                    {category.label}

                                    <ChevronDown
                                        size={18}
                                        className={`transition-transform duration-200 ${
                                            isActive ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                {isActive && (
                                    <div className="border-border-subtle mr-4 flex flex-col gap-y-3 border-r pr-3 pb-3">
                                        {category.subCategories.map((sub) => (
                                            <Link
                                                key={sub.id}
                                                href={`/shop/${category.slug}/${sub.slug}`}
                                                onClick={onNavigate}
                                                className="text-text-secondary hover:text-brand-copper-700 text-sm transition-colors"
                                            >
                                                {sub.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default MobileShopAccordion;
