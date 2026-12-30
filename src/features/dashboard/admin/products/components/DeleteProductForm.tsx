"use client";

import { TrashIcon } from "lucide-react";
import { useActionState, useEffect } from "react";
import { deleteProduct } from "@/features/dashboard/admin/products/actions/product";
import { toast } from "sonner";
import SpinnerLoading from "@/components/ui/loading/SpinnerLoading";
import Button from "@/components/ui/Button";


type DeleteProductFormProps = {
    productId: string;
    closeDialog: () => void;
}
const initialState = {
    success: false,
    message: "",
    errors: {},
    values: null,
};


const DeleteProductForm = ({ productId, closeDialog }: DeleteProductFormProps) => {

    const [state, formAction, isPending] = useActionState(deleteProduct, initialState);

    useEffect(() => {
        if (!state.message) return;


        if (state.success) {
            toast.success(state.message);
        } else {
            toast.error(state.message);
        }
    }, [state]);

    return (

        <div className="flex items-center justify-end gap-3">

            <Button
                variant="outline"
                type="button"
                onClick={closeDialog}
                disabled={isPending}
            >
                انصراف
            </Button>

            <form action={formAction}>
                <input type="hidden" name="id" value={productId} />
                <Button
                    variant="danger"
                    type="submit"
                    aria-label="Delete product"
                >
                    {isPending ? <SpinnerLoading size={6} /> : (
                        <span className="flex items-center gap-x-2">
                            حذف
                            <TrashIcon size={16} />
                        </span>
                    )}
                </Button>
            </form>

        </div>
    );
};

export default DeleteProductForm;