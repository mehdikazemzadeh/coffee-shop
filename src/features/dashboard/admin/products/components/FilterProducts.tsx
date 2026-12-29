"use client";

import Input from "@/components/ui/Input";
import SelectBox from "@/components/ui/SelectBox";
import { SearchIcon } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type FilterProductProps = {
    categories?: {
        id: string;
        title: string;
    }[];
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
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(searchParams.get("search") ?? "");

    const category = searchParams.get("category") ?? "";
    const status = searchParams.get("status") ?? "";
    const sort = searchParams.get("sort") ?? "newest";

    // تغییر پارامترهای URL
    const updateParams = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());

        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }

        // با تغییر فیلتر، به صفحه اول برگرد
        params.delete("page");

        const query = params.toString();

        router.replace(query ? `${pathname}?${query}` : pathname, {
            scroll: false,
        });
    };

    // جستجوی با تأخیر برای جلوگیری از درخواست‌های متعدد
    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== (searchParams.get("search") ?? "")) {
                updateParams("search", search);
            }
        }, 400);

        return () => clearTimeout(timer);
    }, [search]);

    // هماهنگی input با Back و Forward مرورگر
    useEffect(() => {
        setSearch(searchParams.get("search") ?? "");
    }, [searchParams]);

    return (
        <div className="grid grid-cols-2 md:grid-cols-5 items-center gap-3">

            <Input
                icon={<SearchIcon />}
                placeHolder="نام محصول، دسته‌بندی یا شناسه را جستجو کنید ..."
                name="search"
                value={search}
                onChange={setSearch}
                classNameWrapper="col-span-2!"
            />

            <SelectBox
                name="category"
                value={category}
                onChange={(value) => updateParams("category", value)}
                options={[
                    { label: "همه دسته‌بندی‌ها", value: "" },
                    ...categories.map((item) => ({
                        label: item.title,
                        value: item.id,
                    })),
                ]}
            />

            <SelectBox
                name="status"
                value={status}
                options={statusOptions}
                onChange={(value) => updateParams("status", value)}
            />

            <SelectBox
                name="sort"
                className="col-span-2 md:col-span-1"
                value={sort}
                options={sortOptions}
                selectedLabelPrefix="مرتب‌سازی: "
                onChange={(value) => updateParams("sort", value)}
            />

        </div>
    );
};

export default FilterProducts;