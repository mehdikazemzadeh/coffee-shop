import Input from "@/components/ui/Input";
import SelectBox from "@/components/ui/SelectBox";
import { SearchIcon } from "lucide-react";

const roleOptions = [
    { label: "همه نقش‌ها", value: "" },
    { label: "کاربران عادی", value: "user" },
    { label: "فروشندگان", value: "seller" },
    { label: "ادمین‌ها", value: "admin" },
];

const statusOptions = [
    { label: "همه وضعیت‌ها", value: "" },
    { label: "فعال", value: "active" },
    { label: "غیرفعال", value: "inactive" },
    { label: "مسدود شده", value: "banned" },
];

const sortOptions = [
    { label: "جدیدترین", value: "newest" },
    { label: "قدیمی‌ترین", value: "oldest" },
];

const FilterUsers = () => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-5 items-center gap-3">

            <Input
                icon={<SearchIcon />}
                placeHolder="نام، ایمیل یا شماره تلفن کاربر ..."
                name="search"
                // value={search}
                // onChange={setSearch}
                classNameWrapper="col-span-2!"
            />

            <SelectBox
                name="role"
                // value={role}
                // onChange={(value) => updateParams("role", value)}
                // options={roleOptions}
                selectedLabelPrefix="نقش: "
            />

            <SelectBox
                name="status"
                // value={status}
                // onChange={(value) => updateParams("status", value)}
                // options={statusOptions}
                selectedLabelPrefix="وضعیت: "
            />

            <SelectBox
                name="sort"
                // value={sort}
                // onChange={(value) => updateParams("sort", value)}
                // options={sortOptions}
                selectedLabelPrefix="مرتب‌سازی: "
            />

        </div>
    );
};

export default FilterUsers;