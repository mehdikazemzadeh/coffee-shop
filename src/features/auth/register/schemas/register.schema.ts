
import { z } from "zod";

export const registerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, "نام باید حداقل ۳ کاراکتر باشد")
        .max(50, "نام نمی‌تواند بیشتر از ۵۰ کاراکتر باشد"),

    phone: z
        .string()
        .trim()
        .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),

    email: z
        .string()
        .trim()
        .email("ایمیل معتبر نیست"),

    password: z
        .string()
        .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
        .max(128, "رمز عبور نمی‌تواند بیشتر از ۱۲۸ کاراکتر باشد"),
});


export type RegisterInput = z.infer<typeof registerSchema>;
