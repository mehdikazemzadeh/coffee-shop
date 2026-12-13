import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import Dropdown from "@/features/cart/components/CartDropdown";

type CratButtonProps = {
    size?: number;
    className?: string;
    isDropdownOpen?: boolean;
};

const CartButton = ({ size , className = "", isDropdownOpen = true}: CratButtonProps) => {
    return (
        <div className={`group relative hidden md:flex ${className}`}>
            <Link href="/cart">
                <ShoppingCart
                    className="cursor-pointer"
                    size={size ? size : 28}
                />
            </Link>

            {/*<span className="border-bg-page bg-primary absolute -top-0.5 -right-1.5 size-2 rounded-full"></span>*/}

            {
                isDropdownOpen && (
                    <Dropdown />

                )
            }

        </div>
    );
};

export default CartButton;
