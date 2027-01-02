"use client";

import { ShieldCheck, Store, User } from "lucide-react";
import UsersSelectableCard from "@/features/dashboard/admin/users/components/َUsersSelectableCard";
import Button from "@/components/ui/Button";

type ChangeUserRoleFormProps = {
    closeDialog: () => void;
}
const ChangeUserRoleForm = ({closeDialog}:ChangeUserRoleFormProps) => {
    return (
        <>
            <p className="text-sm font-medium -mt-6">نقش مهدی کاظمی را انتخاب کنید.</p>

            <form action="">
                <div className="grid grid-cols-1 gap-y-3 mb-6 pb-6 border-b border-b-border-default">

                    <UsersSelectableCard
                        id="role-user"
                        name="role"
                        value="user"
                        title="کاربر عادی"
                        description="دسترسی به امکانات عمومی سایت"
                        icon={<User size={28} />}
                        color="violet"
                        defaultChecked
                    />

                    <UsersSelectableCard
                        id="role-seller"
                        name="role"
                        value="seller"
                        title="فروشنده"
                        description="مدیریت محصولات و سفارش‌های فروشگاه"
                        icon={<Store size={28} />}
                        color="emerald"
                    />

                    <UsersSelectableCard
                        id="role-admin"
                        name="role"
                        value="admin"
                        title="مدیر سیستم"
                        description="دسترسی کامل به بخش مدیریت سایت"
                        icon={<ShieldCheck size={28} />}
                        color="blue"
                    />



                </div>

                <div className="flex items-center gap-x-2.5">
                    <Button onClick={closeDialog} variant="outline" type="button" fullWidth>انصراف</Button>
                    <Button type="submit" fullWidth>ذخیره تغییرات</Button>
                </div>
            </form>

        </>
    );
};

export default ChangeUserRoleForm;