"use client";

import Button from "@/components/ui/Button";
import { Category, CategoryState } from "@/features/dashboard/admin/categories/types/category.type";
import { useActionState, useEffect } from "react";
import { deleteCategory } from "@/features/dashboard/admin/categories/actions/category";
import { toast } from "sonner";
import BouncingDots from "@/components/ui/loading/BouncingDots";

type DeleteFormProps = {
    closeDialog: () => void;
    category: Category;
};

const initialState: CategoryState = {
    success: false,
    message: "",
    errors: {},
    values: null,
};


const DeleteCategoryForm = ({
                                closeDialog,
                                category,
                            }: DeleteFormProps) => {

    const [state, formAction, isPending] = useActionState(deleteCategory, initialState);

    useEffect(() => {
        if (!state.message) return;
        console.log("STATE:", state)

        if (state.success) {
            toast.success(state.message);
            closeDialog();
        } else {
            toast.error(state.message);
        }
    }, [state, closeDialog]);
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h3 className="text-base font-semibold">
                    آیا از حذف این دسته‌بندی مطمئن هستید؟
                </h3>

                <p className="text-sm leading-7 text-muted-foreground text-wrap">
                    دسته‌بندی{" "}
                    <span className="font-semibold text-foreground">
                        «{category.title}»
                    </span>{" "}
                    حذف خواهد شد. این عملیات ممکن است روی محصولات و
                    زیر‌دسته‌های مرتبط تأثیر بگذارد.
                </p>
            </div>

            <div className="flex items-center justify-end gap-3">
                <Button
                    type="button"
                    className="w-fit!"
                    variant="outline"
                    fullWidth
                    onClick={closeDialog}
                >
                    انصراف
                </Button>

                <form action={formAction}>

                    <input type="hidden" name="id" value={category.id} />
                    <Button
                        type="submit"
                        fullWidth
                        className="bg-red-500 text-white hover:bg-red-600"
                    >
                        {isPending ? <BouncingDots/> : "حذف دسته‌بندی"}

                    </Button>
                </form>
            </div>
        </div>
    );
};

export default DeleteCategoryForm;
