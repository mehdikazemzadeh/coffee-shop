"use client";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

type EditUserFormProps = {
    closeDialog: () => void;
}
const EditUserForm = ({closeDialog}: EditUserFormProps ) => {
    return (

        <>
            <p className="text-sm block -mt-6 font-medium">اطلاعات مهدی کاظمی را تغییر دهید.</p>

            <form>
                <div className="grid grid-cols-1 gap-y-4.5 pb-6 mb-6 border-b border-b-border-default">
                    <Input name="name" placeHolder="مثال: مهدی کاظمی" label="نام و نام خانوادگی" />
                    <Input name="email" type="email" placeHolder="mehdi@example.com" label="ایمیل" />
                    <Input name="phone" type="tel" placeHolder="09966233321" label="شماره تلفن" />
                </div>
                <div className="flex items-center gap-x-2.5">
                    <Button onClick={closeDialog} variant="outline" type="button" fullWidth>انصراف</Button>
                    <Button type="submit" fullWidth>ذخیره تغییرات</Button>
                </div>
            </form>

        </>

    );
};

export default EditUserForm;