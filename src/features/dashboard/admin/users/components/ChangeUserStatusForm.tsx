"use client"

import UsersSelectableCard from "@/features/dashboard/admin/users/components/َUsersSelectableCard";
import Button from "@/components/ui/Button";
import { Ban, CheckCircle2, CirclePause } from "lucide-react";


type ChangeUserStatusFormProps = {
    closeDialog: () => void;
}

const ChangeUserStatusForm = ({closeDialog}: ChangeUserStatusFormProps) => {
    return (
        <>
            <p className="text-sm font-medium -mt-6">وضعیت مهدی کاظمی را انتخاب کنید.</p>

            <form action="">
                <div className="grid grid-cols-1 gap-y-3 mb-6 pb-6 border-b border-b-border-default">

                    <UsersSelectableCard
                        id="status-active"
                        name="status"
                        value="active"
                        title="فعال"
                        description="دسترسی به امکانات حساب کاربری خود"
                        icon={<CheckCircle2 size={28} />}
                        color="emerald"
                        defaultChecked
                    />

                    <UsersSelectableCard
                        id="status-inactive"
                        name="status"
                        value="inactive"
                        title="غیرفعال"
                        description="حساب کاربر موقتاً غیرفعال شده است."
                        icon={<CirclePause size={28} />}
                        color="blue"
                    />
                    <UsersSelectableCard
                        id="status-blocked"
                        name="status"
                        value="blocked"
                        title="مسدود شده"
                        description="محدودیت دسترسی به حساب کاربری خود"
                        icon={<Ban size={28} />}
                        color="red"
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

export default ChangeUserStatusForm;