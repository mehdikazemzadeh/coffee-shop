import { ShoppingCart } from "lucide-react";
import CartDropdown from "@/features/cart/components/CartDropdown";

const CartButton = () => {
    return (
        <div className="relative group hidden md:flex">
            <ShoppingCart className="cursor-pointer" size="28" />

            <span className="border-bg-page bg-primary absolute -top-1 -right-1.5 size-3 rounded-full border"></span>



            <CartDropdown/>

        </div>
    );
};

export default CartButton;
