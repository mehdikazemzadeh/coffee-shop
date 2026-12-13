"use client";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import SelectBox from "@/components/ui/SelectBox";
import { useActionState, useEffect, useState } from "react";
import {  updateCategory } from "@/features/dashboard/admin/categories/actions/category";
import { toast } from "sonner";
import BouncingDots from "@/components/ui/loading/BouncingDots";
import { CategoryState } from "@/features/dashboard/admin/categories/types/category.type";



const initialState: CategoryState = {
    success: false,
    errors: {},
    message: "",
    values: null,
};


export type UpdateCategoryFormProps = {
    category: {
        id: string;
        title: string;
        slug: string;
        parent: string | null;
        sortOrder: number;
        description: string;
        isActive: boolean;
    };
    parentCategories: {
        label: string;
        value: string;
    }[];
    closeDialog: () => void;
}

    const UpdateCategoryForm = ({ category,parentCategories, closeDialog }: UpdateCategoryFormProps) => {
        const [state, formAction, isPending] = useActionState<CategoryState, FormData>(updateCategory, initialState);

        const [values, setValues] = useState({
            title: category.title ?? "",
            slug: category.slug ?? "",
            parent: category.parent ?? "",
            sortOrder: category.sortOrder ?? 0,
            description: category.description ?? "",
            isActive: category.isActive ?? true,
        });


        useEffect(() => {
            if (!state.values) return;

            setValues({
                title: state.values.title ?? "",
                slug: state.values.slug ?? "",
                parent: state.values.parent ?? "",
                sortOrder: state.values.sortOrder ?? 0,
                description: state.values.description ?? "",
                isActive: state.values.isActive ?? true,
            });
        }, [state.values]);

        useEffect(() => {
            if (!state.message) return;

            if (state.success) {
                toast.success(state.message);
                closeDialog()
            } else {
                toast.error(state.message);
            }
        }, [state.success, state.message, closeDialog]);

        const handleChange = (
            name: keyof typeof values,
            value: string | number | boolean,
        ) => {
            setValues((prev) => ({
                ...prev,
                [name]: value,
            }));
        };

    return (
        <form action={formAction} className="w-full rounded-xl">
            <div className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-5 md:gap-y-6">
                <div className="grid grid-cols-1 gap-x-3 gap-y-6 sm:grid-cols-2">
                    <input type="hidden" name="id" value={category.id} />

                    <Input
                        label="نام دسته‌بندی"
                        name="title"
                        onChange={(value) => handleChange("title", value)}
                        value={values?.title ?? ""}
                        error={state.errors?.title?.[0]}
                        placeHolder="مثال: قهوه دمی"
                    />

                    <Input
                        label="اسلاگ"
                        name="slug"

                        onChange={(value) => handleChange("slug", value)}
                        value={values?.slug ?? ""}
                        error={state.errors?.slug?.[0]}
                        placeHolder="مثال: brewed-coffee"
                    />

                    <SelectBox
                        label="دسته‌بندی والد"
                        name="parent"
                        placeholder="انتخاب دسته‌بندی"
                        value={values.parent}
                        onChange={(value) => handleChange("parent", value)}
                        options={[
                            { label: "بدون دسته‌بندی والد", value: "" },
                            ...parentCategories.filter(
                                (item) => item.value !== category.id
                            ),
                        ]}
                        emptyText="دسته‌بندی‌ای وجود ندارد."
                    />

                    <input
                        type="hidden"
                        name="parent"
                        value={values.parent}
                    />


                    <Input
                        label="ترتیب نمایش"
                        name="sortOrder"
                        onChange={(value) => handleChange("sortOrder", value)}
                        value={String(values?.sortOrder ?? "0")}
                        error={state.errors?.sortOrder?.[0]}
                        placeHolder="مثال: 1"
                    />
                </div>

                <Input
                    label="توضیحات"
                    name="description"
                    textarea
                    className="max-h-22"
                    onChange={(value) => handleChange("description", value)}
                    value={values?.description ?? ""}
                    error={state.errors?.description?.[0]}
                    placeHolder="توضیحات دسته‌بندی را وارد کنید..."
                />

                <label className="flex w-fit cursor-pointer items-center gap-3">
                    <input
                        type="checkbox"
                        name="isActive"
                        checked={values?.isActive ?? true}
                        onChange={(e) =>
                            handleChange("isActive", e.target.checked)
                        }
                        className="accent-primary size-4"
                    />
                    <span className="text-sm">فعال بودن دسته‌بندی</span>
                </label>
            </div>

            <div className="mt-6">
                <Button type="submit" size="lg" fullWidth>
                    {isPending ? <BouncingDots /> : "ویرایش دسته بندی"}
                </Button>
            </div>
        </form>
    );
};

export default UpdateCategoryForm;
