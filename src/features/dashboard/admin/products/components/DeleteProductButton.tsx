"use client";

import { TrashIcon } from "lucide-react";
import { useState } from "react";
import DeleteProductForm from "@/features/dashboard/admin/products/components/DeleteProductForm";
import Dialog from "@/components/ui/Dialog";

type DeleteProductButtonProps = {
    productId: string;
    productTitle: string;
}

const DeleteProductButton = ({productId, productTitle}: DeleteProductButtonProps) => {

    const [isOpen, setIsOpen] = useState(false);

    const openDialog = () => setIsOpen(true);
    const closeDialog = () => setIsOpen(false);

    return (
        <>
            <button
                type="button"
                onClick={openDialog}
                aria-label="Delete product"
                className="px-2 py-2.5 w-full cursor-pointer flex-center rounded-lg border border-border-default bg-black/5 hover:bg-red-500/10 hover:text-red-500 active:scale-96 transition-colors"
            >
                <TrashIcon size={20} />
            </button>


            <Dialog
                isOpen={isOpen}
                closeDialog={closeDialog}
                dialogTitle="حذف دسته بندی"
                className="max-w-md gap-y-6"
            >
                {/* Actions */}
                <DeleteProductForm
                    productId={productId}
                    productTitle={productTitle}
                    closeDialog={closeDialog}
                />
            </Dialog>
        </>
    );
};

export default DeleteProductButton;