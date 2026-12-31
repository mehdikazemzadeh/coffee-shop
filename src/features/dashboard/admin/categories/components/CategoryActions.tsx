"use client";

import DashboardHeaderAction from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderAction";
import { PencilIcon, TrashIcon } from "lucide-react";
import UpdateCategoryForm, {
    UpdateCategoryFormProps,
} from "@/features/dashboard/admin/categories/components/UpdateCategoryForm";
import DeleteCategoryForm from "@/features/dashboard/admin/categories/components/DeleteCategoryForm";
import Dialog from "@/components/ui/Dialog";
import { useState } from "react";
import Button from "@/components/ui/Button";

type CategoryActionsProps = {
    parentCategories: {
        label: string;
        value: string;
    }[];
} & Pick<UpdateCategoryFormProps, "category">;

const CategoryActions = ({
    category,
    parentCategories,
}: CategoryActionsProps) => {
    return (
        <div className="flex items-center gap-x-2 select-none">
            <DashboardHeaderAction
                buttonIcon={PencilIcon}
                buttonClassName="bg-primary text-white hover:bg-primary/85 text-white "
                buttonTitle="ویرایش"
                dialogTitle="ویرایش دسته‌بندی"
            >
                {({ closeDialog }) => (
                    <UpdateCategoryForm
                        parentCategories={parentCategories}
                        category={category}
                        closeDialog={closeDialog}
                    />
                )}
            </DashboardHeaderAction>

            <DashboardHeaderAction
                buttonIcon={TrashIcon}
                buttonClassName="bg-red-500 text-white hover:bg-red-500/85"
                buttonTitle="حذف"
                dialogTitle="حذف دسته‌بندی"
            >
                {({ closeDialog }) => (
                    <DeleteCategoryForm
                        category={category}
                        closeDialog={closeDialog}
                    />
                )}
            </DashboardHeaderAction>
        </div>
    );
};

export default CategoryActions;
