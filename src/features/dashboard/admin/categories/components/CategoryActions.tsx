"use client";

import DashboardHeaderAction from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderAction";
import { PencilIcon, TrashIcon } from "lucide-react";
import UpdateCategoryForm, {
    UpdateCategoryFormProps,
} from "@/features/dashboard/admin/categories/components/UpdateCategoryForm";
import Category from "@/models/Category";
import { ReactNode } from "react";



const CategoryActions = ({ category }: UpdateCategoryFormProps) => {
    return (
        <div className="flex items-center gap-x-2">
            <DashboardHeaderAction
                buttonIcon={PencilIcon}
                buttonClassName=" bg-primary text-white hover:bg-primary/85 text-white "
                buttonTitle="ویرایش"
                dialogTitle="ویرایش دسته‌بندی"
            >
                <UpdateCategoryForm category={category} />
            </DashboardHeaderAction>

            <DashboardHeaderAction
                buttonIcon={TrashIcon}
                buttonClassName="bg-red-500 text-white hover:bg-red-500/85"
                buttonTitle="حذف"
                dialogTitle="حذف دسته‌بندی"
            >
                <span></span>
            </DashboardHeaderAction>
        </div>
    );
};

export default CategoryActions;
