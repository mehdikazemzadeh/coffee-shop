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
import { redirect } from "next/navigation";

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

    const titleSlug = createSlug(
        validatedFields.data.title.slice(0, 40)
    );

    const uniqueId = crypto.randomUUID().slice(0, 8);

    const slug = titleSlug
        ? `${titleSlug}-${uniqueId}`
        : `product-${uniqueId}`;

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
        revalidatePath("/admin/products")

        redirect("/admin/products")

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


export const deleteProduct = async (state: ProductState, formData: FormData): Promise<ProductState> => {
    await requireAdmin();
    const id = formData.get("id");

    if (typeof id !== "string" || !id) {
        return {
            success: false,
            message: "شناسه محصول معتبر نیست",
            errors: {},
            values: {},
        }
    }
        try {
            await connectToDb();

            const product = await Product.findById(id);

            if (!product) {
                return {
                    success: false,
                    message: "محصول موردنظر پیدا نشد.",
                    errors: {},
                    values: {},
                }
            }


            await product.deleteOne()

            revalidatePath(`/admin/products/${id}`)
            revalidatePath(`/admin/products`)


            return {
                success: true,
                message: "محصول با موفقیت حذف شد.",
                errors: {},
                values: {},
            }

        } catch (err) {
            console.error("Delete Product Error:", err);

            return {
                success: false,
                message: "خطایی هنگام حذف محصول رخ داد.",
                errors: {},
                values: {},
            };
        }
}