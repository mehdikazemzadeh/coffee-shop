import Image from "next/image";
import SearchInput from "@/components/layouts/Header/SearchInput";
import HeaderActions from "@/components/layouts/Header/HeaderActions/HeaderActions";
import Link from "next/link";

const Header = () => {
    return (
        <header className="border-border-strong text-text-primary h-25 w-full border-b">
            <div className="container h-full">
                <div className="flex-between h-full">
                    <div className="flex items-center gap-x-15">
                        <Link href="/" className="flex items-center gap-x-2">
                            <Image
                                src="/svgs/logo.svg"
                                width={50}
                                height={50}
                                alt="Coffee Logo"
                                priority
                            />

                            <Image
                                src="/svgs/logo-type.svg"
                                width={120}
                                height={120}
                                alt="Coffee Logo"
                                priority
                            />
                        </Link>

                        <SearchInput />
                    </div>
                    <HeaderActions />
                </div>
            </div>
        </header>
    );
};

export default Header;
