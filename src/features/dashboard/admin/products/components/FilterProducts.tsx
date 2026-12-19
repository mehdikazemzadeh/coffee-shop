"use client";

import Input from "@/components/ui/Input";
import { SearchIcon } from "lucide-react";
import SelectBox from "@/components/ui/SelectBox";
import { useState } from "react";


type FilterProductProps = {
    categories?:
        {
            id: string;
            title: string;
        }[]
};


const statusOptions = [
    { label: "همه وضعیت‌ها", value: "" },
    { label: "منتشر شده", value: "published" },
    { label: "پیش‌نویس", value: "draft" },
    { label: "آرشیو شده", value: "archived" },
];

const sortOptions = [
    { label: "جدیدترین", value: "newest" },
    { label: "قدیمی‌تر", value: "oldest" },
    { label: "ارزان‌ترین", value: "cheapest" },
    { label: "گران‌ترین", value: "expensive" },
];


const FilterProducts = ({ categories = [] }: FilterProductProps) => {
    const [category, setCategory] = useState("");
    const [status, setStatus] = useState("");
    const [sort, setSort] = useState("newest");

    return (
        <div className="grid items-center grid-cols-2 md:grid-cols-5 gap-3">


            <Input icon={<SearchIcon />} placeHolder="نام محصول، دسته بندی یا شناسه را جستجو کنید ..." name="search"
                   classNameWrapper="col-span-2! md:col-span-2" />


            <SelectBox name="categories" value={category} onChange={setCategory} className="" options={[{
                label: "همه دسته بندی ها",
                value: "",
            }, ...categories.map((category) => ({
                label: category.title,
                value: category.id,
            })),
            ]}
            />

            <SelectBox name="status" className="" value={status} options={statusOptions} onChange={setStatus} />

            <SelectBox name="sort" className="col-span-2 md:col-span-1" value={sort} options={sortOptions} selectedLabelPrefix="مرتب سازی: "
                       onChange={setSort} />


        </div>
    );
};

export default FilterProducts;