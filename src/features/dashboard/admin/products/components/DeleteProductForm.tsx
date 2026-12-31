"use client";

import { TrashIcon } from "lucide-react";
import { useActionState, useEffect } from "react";
import { deleteProduct } from "@/features/dashboard/admin/products/actions/product";
import { toast } from "sonner";
import SpinnerLoading from "@/components/ui/loading/SpinnerLoading";
import Button from "@/components/ui/Button";


type DeleteProductFormProps = {
    productId: string;
    productTitle: string;
    closeDialog: () => void;
}
const initialState = {
    success: false,
    message: "",
    errors: {},
    values: null,
};


const DeleteProductForm = ({ productId, productTitle, closeDialog }: DeleteProductFormProps) => {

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

        <div className="space-y-6">

            <div className="space-y-2">
                <h3 className="text-base font-semibold">
                    آیا از حذف این محصول مطمئن هستید؟
                </h3>

                <p className="text-muted-foreground text-sm leading-7 text-wrap">
                    محصول{" "}
                    <span className="text-foreground font-semibold">
                        «{productTitle}»
                    </span>{" "}
                    حذف خواهد شد. این عملیات ممکن است روی محصولات و ...
                    مرتبط تأثیر بگذارد.
                </p>
            </div>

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
                            حذف محصول
                            <TrashIcon size={16} />
                        </span>
                        )}
                    </Button>
                </form>
            </div>

        </div>
    );
};

export default DeleteProductForm;