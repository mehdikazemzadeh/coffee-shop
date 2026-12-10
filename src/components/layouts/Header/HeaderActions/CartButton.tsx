import {  ShoppingCart } from "lucide-react";
import Link from "next/link";
import Dropdown from "@/features/cart/components/CartDropdown";

const Button = () => {
    return (
        <div className="group relative hidden md:flex">

            <Link href="/cart">
                <ShoppingCart className="cursor-pointer" size="28" />
            </Link>

            {/*<span className="border-bg-page bg-primary absolute -top-0.5 -right-1.5 size-2 rounded-full"></span>*/}

            <Dropdown />
        </div>
    );
};

export default Button;
