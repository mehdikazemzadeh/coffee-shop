"use client"

import DashboardHeaderAction from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderAction";
import { Ban, PencilIcon, ShieldCheck, TrashIcon } from "lucide-react";
import EditUserForm from "@/features/dashboard/admin/users/components/EditUserForm";
import ChangeUserRoleForm from "@/features/dashboard/admin/users/components/ChangeUserRoleForm";
import ChangeUserStatusForm from "@/features/dashboard/admin/users/components/ChangeUserStatusForm";

const UsersActions = () => {
    return (
        <div className="flex items-center gap-x-2 select-none">
            <DashboardHeaderAction
                className="md:max-w-md!"
                buttonIcon={PencilIcon}
                buttonClassName="bg-primary text-white hover:bg-primary/85 py-2.5"
                dialogTitle="ویرایش اطلاعات کاربر"

            >
                {({ closeDialog }) => (
                    <EditUserForm closeDialog={closeDialog}/>
                )}
            </DashboardHeaderAction>

            <DashboardHeaderAction
                className="md:max-w-md!"
                buttonIcon={ShieldCheck}
                buttonClassName="bg-violet-500 text-white hover:bg-violet-500/85 py-2.5"
                dialogTitle="تغییر نقش کاربر"
            >
                {({ closeDialog }) => (
                    <ChangeUserRoleForm closeDialog={closeDialog} />
                )}
            </DashboardHeaderAction>

            <DashboardHeaderAction
                className="md:max-w-md!"
                buttonIcon={Ban}
                buttonClassName="bg-red-500 text-white hover:bg-red-500/85 py-2.5"
                dialogTitle="تغییر وضعیت کاربر"
            >
                {({ closeDialog }) => (
                    <ChangeUserStatusForm closeDialog={closeDialog}/>
                )}
            </DashboardHeaderAction>
        </div>
    );
};

export default UsersActions;