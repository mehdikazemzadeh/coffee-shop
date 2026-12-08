import { Search } from "lucide-react";

const SearchInput = () => {
    return (
        <div className="border-input-border mx-auto  flex-between focus-within:border-input-border-focus w-auto sm:w-100 md:w-80 lg:w-100 xl:w-130 gap-x-3 rounded-xl border px-6 py-2.5 transition-colors">
            <input
                type="text"
                placeholder="جستجو ..."
                className="caret-input-border-focus placeholder:text-brand-copper-700 w-full text-sm md:text-base outline-none"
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
