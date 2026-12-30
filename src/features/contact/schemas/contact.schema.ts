import { z } from "zod";

export const contactSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "نام باید حداقل ۲ کاراکتر باشد")
        .max(50, "نام نمی‌تواند بیشتر از ۵۰ کاراکتر باشد"),

    phone: z
        .string()
        .trim()
        .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),

    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("ایمیل معتبر نیست")
        .max(254, "ایمیل بیش از حد طولانی است"),

    subject: z
        .string()
        .trim()
        .min(6, "موضوع باید حداقل ۶ کاراکتر باشد")
        .max(50, "موضوع نمی‌تواند بیشتر از ۵۰ کاراکتر باشد"),

    content: z
        .string()
        .trim()
        .min(8, "پیام باید حداقل ۸ کاراکتر باشد")
        .max(800, "پیام نمی‌تواند بیشتر از ۸۰۰ کاراکتر باشد"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
