"use client";

import Input from "@/components/ui/Input";
import { SearchIcon } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const CategorySearch = () => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(searchParams.get("search") ?? "");


    const updateParams = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());

        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }

        params.delete("page");

        const query = params.toString();
        router.replace(query ? `${pathname}?${query}` : pathname, {
            scroll: false,
        });
    };

    useEffect(() => {

        const timer = setTimeout(() => {
            if (search !== (searchParams.get("search") ?? "")) {
                updateParams("search", search);
            }
        }, 400);

        return () => clearTimeout(timer);

    }, [search]);

    return (
        <Input
            className="h-13!"
            icon={<SearchIcon />}
            placeHolder="جستجو در دسته بندی ها ..."
            name="search"
            value={search}
            onChange={setSearch}
        />
    );
};

export default CategorySearch;