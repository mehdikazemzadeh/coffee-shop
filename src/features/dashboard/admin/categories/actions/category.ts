"use server";

import {
    CategoryFormValues,
    categorySchema,
} from "@/features/dashboard/admin/categories/schemas/category.schema";
import { connectToDb } from "@/lib/db/db";
import { requireAdmin } from "@/lib/auth/auth-guard";
import Category from "@/models/Category";
import { revalidatePath } from "next/cache";
import { CategoryState } from "@/features/dashboard/admin/categories/types/category.type";


export const createCategory = async (
    state: CategoryState,
    formData: FormData,
): Promise<CategoryState> => {
    await requireAdmin();
    console.log("Parent from FormData:", formData.get("parent"));
    const rawData = {
        title: formData.get("title"),
        slug: formData.get("slug"),
        parent: formData.get("parent") || null,
        sortOrder: Number(formData.get("sortOrder") || 0),
        description: formData.get("description") || "",
        isActive: formData.get("isActive") === "on",
    };

    const validatedFields = categorySchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            success: false,
            message: "لطفاً خطاهای فرم را برطرف کنید.",
            errors: validatedFields.error.flatten().fieldErrors,
            values: rawData as Partial<CategoryFormValues>,
        };
    }

    const { title, slug, parent, sortOrder, description, isActive } =
        validatedFields.data;

    try {
        await connectToDb();

        const existingCategory = await Category.findOne({ slug });

        if (existingCategory) {
            return {
                success: false,
                message: "لینک دسته‌بندی تکراری می‌باشد.",
                errors: {
                    slug: ["این اسلاگ قبلاً استفاده شده است."],
                },
                values: rawData as Partial<CategoryFormValues>,
            };
        }

        await Category.create({
            title,
            slug,
            parent: parent || null,
            sortOrder,
            description,
            isActive,
        });

        revalidatePath("/admin/categories");

        return {
            success: true,
            message: "دسته‌بندی با موفقیت ایجاد شد.",
            errors: {},
            values: {},
        };
    } catch (err) {
        console.error("Create Category Error:", err);

        return {
            success: false,
            message: "خطایی هنگام ایجاد دسته‌بندی رخ داد.",
        };
    }
};


export const updateCategory = async (state: CategoryState, formData: FormData): Promise<CategoryState> => {


    await requireAdmin();

    const id = formData.get("id");

        if (typeof id !== "string" || !id) {
            return {
                success: false,
                message: "شناسه دسته‌بندی معتبر نیست.",
            };
        }

    const rawData = {
        title: formData.get("title"),
        slug: formData.get("slug"),
        parent: formData.get("parent") || null,
        sortOrder: Number(formData.get("sortOrder") || 0),
        description: formData.get("description") || "",
        isActive: formData.get("isActive") === "on",
    };

    const validatedFields = categorySchema.safeParse(rawData);

    if (!validatedFields.success) {
        if (!validatedFields.success) {
            return {
                success: false,
                message: "لطفاً خطاهای فرم را برطرف کنید.",
                errors: validatedFields.error.flatten().fieldErrors,
                values: rawData as Partial<CategoryFormValues>,
            };
        }

    }
    try {

        await connectToDb();

        const result = await Category.updateOne({ _id: id },
            {
                $set: validatedFields.data,
            });

        if (result.matchedCount === 0) {
            return {
                success: false,
                message: "دسته‌بندی موردنظر پیدا نشد.",
            };
        }

        return {
            success: true,
            message: "دسته‌بندی با موفقیت ویرایش شد.",
            errors: {},
            values: null,
        };

    } catch (err) {
        console.error("Update Category Error:", err);
        return {
            success: false,
            message: "خطایی هنگام ویرایش دسته‌بندی رخ داد.",
        };

    }


};

export const deleteCategory = async (state: CategoryState, formData: FormData): Promise<CategoryState> => {
    await requireAdmin();

    const id = formData?.get("id");

    console.log("RECEIVED ID:", id, "CATEGORY PROP ID:", formData);



    if (typeof id !== "string" || !id) {
        return {
            success: false,
            message: "شناسه دسته‌بندی معتبر نیست.",
        };
    }


    try {

        await connectToDb();

        const category  = await Category.findById(id)

        if (!category) {
            return {
                success: false,
                message: "دسته‌بندی موردنظر پیدا نشد.",
            };
        }


        await Category.deleteOne({_id: id})

        revalidatePath("/admin/categories");

        return {
            success: true,
            message: "دسته‌بندی با موفقیت حذف شد.",
            errors: {},
            values: null,
        };


    } catch (err) {
        console.error("Delete Category Error:", err);


        return {
            success: false,
            message: "خطایی هنگام حذف دسته‌بندی رخ داد.",
            errors: {},
            values: null,
        };
    }

}