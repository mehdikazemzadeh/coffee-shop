import { Search } from "lucide-react";

const SearchInput = () => {
    return (
        <div className="border-input-border flex-between focus-within:border-input-border-focus w-130 gap-x-3 rounded-2xl border px-6 py-3 transition-colors">
            <input
                type="text"
                placeholder="جستجو ..."
                className="caret-input-border-focus placeholder:text-brand-copper-700 w-full outline-none"
            />

            <button
                type="button"
                className="text-brand-copper-700 cursor-pointer"
            >
                <Search size={24} />
            </button>
        </div>
    );
};

export default SearchInput;
