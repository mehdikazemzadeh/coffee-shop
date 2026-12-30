"use client";

import { TrashIcon } from "lucide-react";
import { useState } from "react";
import DashboardDialog from "@/components/dashboard/common/DashboardDialog";
import DeleteProductForm from "@/features/dashboard/admin/products/components/DeleteProductForm";

type DeleteProductButtonProps = {
    productId: string;
}

const DeleteProductButton = ({productId}: DeleteProductButtonProps) => {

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

            <DashboardDialog
                isOpen={isOpen}
                closeDialog={closeDialog}
                className="max-w-md gap-y-6"
            >
                <div className="flex flex-col items-center text-center gap-y-4">

                    {/* Icon */}
                    <div className="size-16 rounded-2xl bg-red-500/10 text-red-500 flex-center">
                        <TrashIcon size={30} strokeWidth={1.8} />
                    </div>

                    {/* Description */}
                    <div className="flex flex-col gap-y-2">
                        <h4 className="font-semibold text-base">
                            از حذف این محصول مطمئن هستید؟
                        </h4>

                        <p className="text-sm leading-7 text-text-secondary">
                            با حذف این محصول، اطلاعات آن از فروشگاه پاک می‌شود.
                            این عملیات قابل بازگشت نیست.
                        </p>
                    </div>

                </div>

                {/* Actions */}
                <DeleteProductForm
                    productId={productId}
                    closeDialog={closeDialog}
                />
            </DashboardDialog>
        </>
    );
};

export default DeleteProductButton;