"use client"

import Link from "next/link";
import { useState } from "react";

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

export const categories: Category[] = [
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

const MegaMenu = () => {

    const [selectedCategory, setSelectedCategory] = useState(categories[0]);


    return (
        <div className="border-border-strong text-foreground invisible absolute top-full mt-2 flex items-stretch w-120  gap-x-4 rounded-2xl border bg-bg-surface p-5 text-sm opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
            <div className="flex w-1/2 flex-col gap-y-2">
                {categories.map((category) => (
                    <Link
                        href={`/shop/${category.slug}`}
                        onMouseEnter={() => setSelectedCategory(category)}
                        className={`rounded-lg px-3 py-3 transition-colors ${
                            selectedCategory.id === category.id
                                ? "bg-border-subtle"
                                : "hover:bg-border-subtle"
                        }`}
                        key={category.id}
                    >
                        {category.label}
                    </Link>
                ))}
            </div>
            <div className="bg-border-subtle flex items-start w-1/2 flex-col gap-y-2 rounded-xl p-2">
                {selectedCategory.subCategories.map((subCategory) => (
                    <Link
                        href={`/shop/${selectedCategory.slug}/${subCategory.slug}`}
                        className="rounded-lg px-3 py-1 transition-colors inline-block hover:text-orange-400"
                        key={subCategory.id}
                    >
                        {subCategory.label}
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default MegaMenu;