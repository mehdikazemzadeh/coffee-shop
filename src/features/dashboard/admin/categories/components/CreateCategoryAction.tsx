"use client"

import DashboardHeaderAction from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderAction";
import CreateCategoryForm from "@/features/dashboard/admin/categories/components/CreateCategoryForm";

const CreateCategoryAction = () => {
    return (
        <DashboardHeaderAction
            showHeaderSection
            buttonTitle="ایجاد دسته بندی"
            desc="دسته‌بندی‌های فروشگاه را ایجاد، ویرایش و سازمان‌دهی کنید."
            title="مدیریت دسته بندی ها"
            dialogTitle="ایجاد دسته بندی جدید"
        >
            {({ closeDialog }) => (
                <CreateCategoryForm
                    closeDialog={closeDialog}
                />
            )}
        </DashboardHeaderAction>
    );
};

export default CreateCategoryAction;