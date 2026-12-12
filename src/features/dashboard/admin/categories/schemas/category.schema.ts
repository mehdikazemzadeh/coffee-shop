
import { z } from "zod";

export const categorySchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, "عنوان باید حداقل ۳ کاراکتر داشته باشد"),

    slug: z
        .string()
        .trim()
        .min(2, "اسلاگ باید حداقل ۲ کاراکتر داشته باشد")
        .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            "اسلاگ باید انگلیسی و شامل حروف کوچک، اعداد و خط تیره باشد"
        ),

    parent: z
        .string()
        .nullable()
        .default(null),

    sortOrder: z
        .number()
        .int("ترتیب نمایش باید عدد صحیح باشد")
        .min(0, "ترتیب نمایش نمی‌تواند منفی باشد")
        .default(0),

    description: z
        .string()
        .trim()
        .refine(
            (value) => value === "" || value.length >= 12,
            "توضیحات باید حداقل ۱۲ کاراکتر داشته باشد"
        )
        .default(""),

    isActive: z
        .boolean()
        .default(true),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;
