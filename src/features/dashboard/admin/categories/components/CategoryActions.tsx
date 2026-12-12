"use client"

import DashboardHeaderAction from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderAction";
import { PencilIcon, TrashIcon } from "lucide-react";

const CategoryActions = () => {
    return (
        <div className="flex items-center  gap-x-2">


            <DashboardHeaderAction
                buttonIcon={PencilIcon}
                buttonClassName="px-5! py-2.5! bg-primary text-white hover:bg-primary/85 text-white "
                buttonTitle="ویرایش"
            >
                س
            </DashboardHeaderAction>
            <DashboardHeaderAction
                buttonIcon={TrashIcon}
                buttonClassName="px-5! py-2.5! bg-red-500 text-white hover:bg-red-500/85"
                buttonTitle="حذف"
            >
                س
            </DashboardHeaderAction>

        </div>
    );
};

export default CategoryActions;