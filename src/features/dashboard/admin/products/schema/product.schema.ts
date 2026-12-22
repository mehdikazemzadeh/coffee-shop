import { z } from "zod";
import { imageSchema } from "@/lib/validations/image.schema";

export const productSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, "عنوان محصول باید حداقل ۳ کاراکتر داشته باشد")
        .max(120, "عنوان محصول نمی‌تواند بیشتر از ۱۲۰ کاراکتر باشد"),

    category: z.string().min(1, "انتخاب دسته‌بندی الزامی است"),

    subcategory: z.string().nullable().default(null),

    brand: z
        .string()
        .trim()
        .max(80, "نام برند نمی‌تواند بیشتر از ۸۰ کاراکتر باشد")
        .default(""),

    shortDescription: z
        .string()
        .trim()
        .max(250, "توضیحات کوتاه نمی‌تواند بیشتر از ۲۵۰ کاراکتر باشد")
        .default(""),

    description: z
        .string()
        .trim()
        .min(10, "توضیحات محصول باید حداقل ۱۰ کاراکتر داشته باشد")
        .max(10000, "توضیحات محصول بیش از حد طولانی است"),

    images: z
        .array(imageSchema)
        .min(1, "حداقل یک تصویر برای محصول انتخاب کنید")
        .max(8, "حداکثر ۸ تصویر می‌توانید انتخاب کنید"),

    price: z
        .number()
        .int("قیمت باید عدد صحیح باشد")
        .min(0, "قیمت نمی‌تواند منفی باشد"),

    discountPercent: z
        .number()
        .int("درصد تخفیف باید عدد صحیح باشد")
        .min(0, "درصد تخفیف نمی‌تواند کمتر از صفر باشد")
        .max(100, "درصد تخفیف نمی‌تواند بیشتر از ۱۰۰ باشد")
        .default(0),

    stock: z
        .number()
        .int("موجودی باید عدد صحیح باشد")
        .min(0, "موجودی نمی‌تواند منفی باشد")
        .default(0),

    sku: z
        .string()
        .trim()
        .max(64, "کد محصول نمی‌تواند بیشتر از ۶۴ کاراکتر باشد")
        .default(""),

    attributes: z
        .array(
            z.object({
                name: z
                    .string()
                    .trim()
                    .min(1, "عنوان ویژگی الزامی است")
                    .max(50, "عنوان ویژگی نمی‌تواند بیشتر از ۵۰ کاراکتر باشد"),

                value: z
                    .string()
                    .trim()
                    .min(1, "مقدار ویژگی الزامی است")
                    .max(
                        200,
                        "مقدار ویژگی نمی‌تواند بیشتر از ۲۰۰ کاراکتر باشد",
                    ),
            }),
        )
        .max(30, "حداکثر ۳۰ ویژگی می‌توانید ثبت کنید")
        .default([]),

    status: z.enum(["draft", "published", "archived"]).default("draft"),

    publishedAt: z.date().nullable().default(null),
});

export type ProductFormValues = z.infer<typeof productSchema>;

export type ProductAttributeField = ProductFormValues["attributes"][number] & {
    id: string;
};

export type ProductFormStateValues = Omit<ProductFormValues, "attributes"> & {
    attributes: ProductAttributeField[];
};