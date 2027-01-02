"use server";

import { requireAdmin } from "@/lib/auth/auth-guard";
import {
    ProductFormValues,
    productSchema,
} from "@/features/dashboard/admin/products/schema/product.schema";
import { connectToDb } from "@/lib/db/db";
import Product from "@/models/Product";
import { revalidatePath } from "next/cache";
import { ProductState } from "@/features/dashboard/admin/products/types/poroduct.type";
import { slugify } from "farsit";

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
    const titleSlug = slugify(validatedFields.data.title, {
        maxLength: 60,
    });

    const uniqueId = crypto.randomUUID().slice(0, 8);

    const slug = `${titleSlug || "product"}-${uniqueId}`;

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

    console.log("Submitted status:", rawData.status);
    try {

        await connectToDb();
        const existingProduct = await Product.findById(id).select("title publishedAt status slug");

        if (!existingProduct) {
            return {
                success: false,
                message: "محصول مورد نظر پیدا نشد.",
                errors: {},
                values: {},
            };
        }

        const titleSlug = slugify(validatedFields.data.title, {
            maxLength: 60,
        });

        const slug =
            existingProduct.title !== validatedFields.data.title
                ? `${titleSlug || "product"}-${crypto.randomUUID().slice(0, 8)}`
                : existingProduct.slug;

        const publishedAt =
            validatedFields.data.status === "published"
                ? existingProduct.publishedAt ?? new Date()
                : null;

        const result = await Product.updateOne({ _id: id }, {
            $set: { ...validatedFields.data, slug, publishedAt },
        });

        if (result.matchedCount === 0) {
            return {
                success: false,
                message: "محصول مورد نظر پیدا نشد.",
                errors: {},
                values: {},
            };
        }

        revalidatePath(`/admin/products/edit/${id}`, "page");
        revalidatePath("/admin/products");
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
        };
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
            };
        }


        await product.deleteOne();

        revalidatePath(`/admin/products/${id}`);
        revalidatePath(`/admin/products`);


        return {
            success: true,
            message: "محصول با موفقیت حذف شد.",
            errors: {},
            values: {},
        };

    } catch (err) {
        console.error("Delete Product Error:", err);

        return {
            success: false,
            message: "خطایی هنگام حذف محصول رخ داد.",
            errors: {},
            values: {},
        };
    }
};