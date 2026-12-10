import { Search } from "lucide-react";
import Link from "next/link";

const SearchButton = () => {
    return (

        <Link href="/"
              type="button"
              className=" cursor-pointer"
        >
            <Search size={28} />
        </Link>
    );
};

export default SearchButton;
