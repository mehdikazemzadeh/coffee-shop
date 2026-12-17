import { z } from "zod";

export const imageSchema = z.object({
    fileId: z
        .string()
        .min(1, "شناسه تصویر الزامی است"),

    url: z
        .string()
        .url("آدرس تصویر معتبر نیست"),

    name: z
        .string()
        .trim()
        .min(1, "نام تصویر الزامی است")
        .max(255),

    width: z
        .number()
        .int()
        .positive(),

    height: z
        .number()
        .int()
        .positive(),
});

export type ImageAsset = z.infer<typeof imageSchema>;