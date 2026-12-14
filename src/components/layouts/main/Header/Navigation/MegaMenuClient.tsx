"use client";
import Link from "next/link";
import { useState } from "react";
import { MegaMenuCategory } from "@/components/layouts/main/Header/Navigation/navigation.types";

type Props = {
    categories: MegaMenuCategory[];
};

const MegaMenuClient = ({ categories }: Props) => {
    const [selectedCategory, setSelectedCategory] =
        useState<MegaMenuCategory | null>(categories[0] ?? null);

    if (!selectedCategory) return null;

    return (
        <div className="border-border-strong text-foreground bg-bg-surface invisible absolute top-full mt-2 flex w-120 items-stretch gap-x-4 rounded-2xl border p-5 text-sm opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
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
                        {category.title}
                    </Link>
                ))}
            </div>
            <div className="bg-border-subtle flex w-1/2 flex-col items-start gap-y-2 rounded-xl p-2">
                {selectedCategory.subCategories.map((subCategory) => (
                    <Link
                        href={`/shop/${selectedCategory.slug}/${subCategory.slug}`}
                        className="inline-block rounded-lg px-3 py-1 transition-colors hover:text-orange-400"
                        key={subCategory.id}
                    >
                        {subCategory.title}
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default MegaMenuClient;
