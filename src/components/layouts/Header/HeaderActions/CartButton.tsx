import { ShoppingCart } from "lucide-react";

const CartButton = () => {
    return (
        <div className="relative">
            <ShoppingCart className="cursor-pointer" size="28" />

            <span className="border-bg-page bg-primary absolute -top-1 -right-1.5 size-3 rounded-full border"></span>

            <div></div>
        </div>
    );
};

export default CartButton;
