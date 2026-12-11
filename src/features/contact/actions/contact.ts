"use server";

import { contactSchema } from "@/features/contact/schemas/contact.schema";
import type { ContactInput } from "../schemas/contact.schema";
import { z } from "zod";
import { connectToDb } from "@/lib/db/db";
import Contact from "@/models/Contact";

type ContactState = {
    success: boolean;
    message: string;
    errors?: Partial<Record<keyof ContactInput, string[]>>;
    values?: Partial<ContactInput>;
};

export const submitContactUs = async (
    state: ContactState,
    formData: FormData,
): Promise<ContactState> => {
    const name = formData.get("name");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const content = formData.get("content");

    const values = { name, phone, email, subject, content };

    const result = contactSchema.safeParse(values);

    if (!result.success) {
        return {
            success: false,
            errors: z.flattenError(result.error).fieldErrors,
            message: "لطفا تمامی فیلد هارا پر کنید.",
            values: values as Partial<ContactInput>,
        };
    }

    try {
        await connectToDb();

        await Contact.create(result.data);

        return {
            success: true,
            message:
                "پیام شما با موفقیت ارسال شد. از اینکه با ما در ارتباط هستید سپاسگزاریم.",
            errors: {},
            values: {},
        };
    } catch (err) {
        console.error("Contact form error:", err);

        return {
            success: false,
            errors: {},
            message:
                "ارسال پیام با مشکل مواجه شد. لطفاً چند لحظه دیگر دوباره تلاش کنید.",
            values: result.data,
        };
    }
};
