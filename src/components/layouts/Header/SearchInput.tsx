import { Search } from "lucide-react";

const SearchInput = () => {
    return (
        <div className="border-input-border flex-between focus-within:border-input-border-focus mx-auto w-auto gap-x-3 rounded-xl border px-6 py-2.5 transition-colors sm:w-100 md:w-80 lg:w-100 xl:w-130">
            <input
                type="text"
                placeholder="جستجو ..."
                className="caret-input-border-focus placeholder:text-brand-copper-700 w-full text-sm outline-none md:text-base"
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
