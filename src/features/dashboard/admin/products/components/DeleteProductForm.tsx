"use client";

import { TrashIcon } from "lucide-react";
import { useActionState, useEffect } from "react";
import { deleteProduct } from "@/features/dashboard/admin/products/actions/product";
import { toast } from "sonner";
import SpinnerLoading from "@/components/ui/loading/SpinnerLoading";



type DeleteProductFormProps = {
    productId: string;
}
const initialState = {
    success: false,
    message: "",
    errors: {},
    values: null,
};


const DeleteProductForm = ({productId}: DeleteProductFormProps) => {

    const [state, formAction, isPending] = useActionState(deleteProduct, initialState);

    useEffect(() => {
        if (!state.message) return;


        if (state.success) {
            toast.success(state.message);
        } else {
            toast.error(state.message);
        }
    }, [state])

    return (
        <form action={formAction}
              className="px-2 py-2.5 w-full cursor-pointer flex-center rounded-lg border border-border-default bg-black/5 hover:bg-red-500/10 hover:text-red-500 active:scale-96 transition-colors">
            <input type="hidden" name="id" value={productId} />
            <button
                type="submit"
                aria-label="Delete product"
            >
                {isPending ? <SpinnerLoading size={6} /> : <TrashIcon size={20} />}
            </button>
        </form>
    );
};

export default DeleteProductForm;