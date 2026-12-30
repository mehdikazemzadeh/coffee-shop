"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation";


type ContactFilter = "all" | "read" | "unread";

const filters: { name: ContactFilter; label: string }[] = [
    { name: "all", label: "همه" },
    { name: "read", label: "خوانده‌شده" },
    { name: "unread", label: "خوانده‌نشده" },
];

const ContactsFilter = () => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const currentFilter = searchParams.get("filter") || "all";


    const updateParams = (value: string) => {
        const params = new URLSearchParams(searchParams.toString())
        if (value === "all") {
            params.delete("filter");
        } else {
            params.set("filter", value);
        }

        params.delete("page");

        const query = params.toString();

        router.replace(
            query ? `${pathname}?${query}` : pathname,
            { scroll: false }
        );
    }

    return (
        <div className="flex items-center gap-x-3 text-sm">
            {filters.map((filter) => {
                const isActive = currentFilter === filter.name;

                return (
                    <button
                        key={filter.name}
                        type="button"
                        name={filter.name}
                        onClick={() => updateParams(filter.name)}
                        aria-pressed={isActive}
                        className={`px-4.5 py-2 rounded-lg border transition-colors ${
                            isActive
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border-default hover:bg-border-subtle"
                        }`}
                    >
                        {filter.label}
                    </button>
                );
            })}
        </div>
    );
};

export default ContactsFilter;