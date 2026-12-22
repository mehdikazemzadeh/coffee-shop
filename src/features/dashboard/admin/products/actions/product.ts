"use server";

import { requireAdmin } from "@/lib/auth/auth-guard";
import {
    ProductFormValues,
    productSchema,
} from "@/features/dashboard/admin/products/schema/product.schema";
import { connectToDb } from "@/lib/db/db";
import { createSlug } from "@/lib/utils/create-slug";
import Product from "@/models/Product";
import { revalidatePath } from "next/cache";
import { ProductState } from "@/features/dashboard/admin/products/types/poroduct.type";

const getJsonField = (formData: FormData, name: string): unknown => {
    const value = formData.get(name);

    if (typeof value !== "string") return [];

    try {
        return JSON.parse(value);
    } catch {
        return null;
    }
};

export const createProduct = async (
    state: ProductState,
    formData: FormData,
): Promise<ProductState> => {
    await requireAdmin();

    const rawData = {
        title: formData.get("title"),
        category: formData.get("category"),
        subcategory: formData.get("subcategory") || null,
        brand: formData.get("brand") || "",
        shortDescription: formData.get("shortDescription") || "",
        description: formData.get("description"),
        images: getJsonField(formData, "images"),
        price: Number(formData.get("price")),
        discountPercent: Number(formData.get("discountPercent") || 0),
        stock: Number(formData.get("stock") || 0),
        sku: formData.get("sku") || "",
        attributes: getJsonField(formData, "attributes"),
        status: formData.get("status") || "draft",
    };

    const validatedFields = productSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            success: false,
            message: "لطفاً خطاهای فرم را برطرف کنید.",
            errors: validatedFields.error.flatten().fieldErrors,
            values: rawData as Partial<ProductFormValues>,
        };
    }

    const slug = createSlug(validatedFields.data.title);

    if (!slug) {
        return {
            success: false,
            message: "عنوان محصول برای ساخت لینک معتبر نیست.",
            values: rawData as Partial<ProductFormValues>,
        };
    }
    try {
        await connectToDb();

        const existingProduct = await Product.findOne({ slug });

        if (existingProduct) {
            return {
                success: false,
                message: "لینک محصول تکراری می‌باشد.",
                errors: {
                    slug: ["این اسلاگ قبلاً استفاده شده است."],
                },
                values: rawData as Partial<ProductFormValues>,
            };
        }

        const publishedAt = validatedFields.data.status === "published" ? new Date() : null;

        await Product.create({ ...validatedFields.data, slug, publishedAt });

        revalidatePath("/admin/products");

        return {
            success: true,
            message: "محصول با موفقیت ایجاد شد",
            errors: {},
            values: {},
        };
    } catch (err) {
        console.error("Create Product Error:", err);

        if (
            typeof err === "object" &&
            err !== null &&
            "code" in err &&
            err.code === 11000
        ) {
            return {
                success: false,
                message: "لینک محصول تکراری می‌باشد.",
                errors: {
                    slug: ["این اسلاگ قبلاً استفاده شده است."],
                },
                values: rawData as Partial<ProductFormValues>,
            };
        }

        return {
            success: false,
            message: "خطایی هنگام ایجاد محصول رخ داد.",
            errors: {},
            values: rawData as Partial<ProductFormValues>,
        };
    }
};


export const updateProduct = async (state: ProductState, formData: FormData): Promise<ProductState> => {

    await requireAdmin();

    const id = formData.get("id");
    if (typeof id !== "string" || !id) {
        return {
            success: false,
            message: "شناسه محصول معتبر نیست.",
            errors: {},
            values: {},
        };
    }

    const rawData = {
        title: formData.get("title"),
        category: formData.get("category"),
        subcategory: formData.get("subcategory") || null,
        brand: formData.get("brand") || "",
        shortDescription: formData.get("shortDescription") || "",
        description: formData.get("description"),
        images: getJsonField(formData, "images"),
        price: Number(formData.get("price")),
        discountPercent: Number(formData.get("discountPercent") || 0),
        stock: Number(formData.get("stock") || 0),
        sku: formData.get("sku") || "",
        attributes: getJsonField(formData, "attributes"),
        status: formData.get("status") || "draft",
    };


    const validatedFields = productSchema.safeParse(rawData);


    if (!validatedFields.success) {
        return {
            success: false,
            message: "لطفاً خطاهای فرم را برطرف کنید.",
            errors: validatedFields.error.flatten().fieldErrors,
            values: rawData as Partial<ProductFormValues>,
        };
    }


    try {

        await connectToDb();

        const result = await Product.updateOne({ _id: id }, {
            $set: validatedFields.data,
        });

        if (result.matchedCount === 0) {
            return {
                success: false,
                message: "محصول مورد نظر پیدا نشد.",
                errors: {},
                values: {},
            }
        }
        revalidatePath(`/admin/products/edit/${id}`)

        return {
            success: true,
            message: "محصول با موفقیت ویرایش شد",
            errors: {},
            values: {},
        };

    } catch (err) {
        console.error("Update Product Error:", err);

        return {
            success: false,
            message: "خطایی هنگام ویرایش محصول رخ داد.",
            errors: {},
            values: rawData as Partial<ProductFormValues>,
        };
    }
};