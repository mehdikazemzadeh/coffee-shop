"use server";

import { contactSchema } from "@/features/contact/schemas/contact.schema";
import type { ContactFormValues } from "../schemas/contact.schema";
import { z } from "zod";
import { connectToDb } from "@/lib/db/db";
import Contact from "@/models/Contact";
import { ContactsState } from "@/features/dashboard/admin/contacts/types/contacts.type";
import { requireAdmin } from "@/lib/auth/auth-guard";
import { revalidatePath } from "next/cache";

type ContactState = {
    success: boolean;
    message: string;
    errors?: Partial<Record<keyof ContactFormValues, string[]>>;
    values?: Partial<ContactFormValues>;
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
            values: values as Partial<ContactFormValues>,
        };
    }

    try {
        await connectToDb();

        await Contact.create(result.data);

        return {
            success: true,
            message:
                "پیام شما با موفقیت ارسال شد.",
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


export const markContactAsRead = async (state: ContactsState, formData: FormData): Promise<ContactsState> => {
    await requireAdmin();

    const id = formData.get("id");

    if (typeof id !== "string" || !id) {
        return {
            success: false,
            message: "شناسه پیام معتبر نیست."
        }
    }

    try {
        await connectToDb();

        const result = await Contact.updateOne({ _id: id , isRead: { $ne: true }}, {
            $set: { isRead: true },
        });
        if (result.matchedCount === 0) {
            const contactExists = await Contact.exists({ _id: id });

            return {
                success: false,
                message: contactExists
                    ? "این پیام قبلاً خوانده شده است."
                    : "پیام موردنظر پیدا نشد.",
            };
        }

        revalidatePath("/admin/contacts");

        return {
            success: true,
            message: "پیام با موفقیت خوانده شد",
        };

    } catch (err) {
        console.error("Contact form error:", err);
        return {
            success: false,
            message: "خطایی در علامت‌گذاری پیام رخ داد",
        };
    }
};

export const deleteContact = async (state: ContactsState, formData: FormData): Promise<ContactsState> => {

    await requireAdmin();

    const id = formData.get("id");

    if (typeof id !== "string" || !id) {
        return {
            success: false,
            message: "شناسه پیام معتبر نیست.",
        };
    }

    try {
        await connectToDb();

        const result = await Contact.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            return {
                success: false,
                message: "پیام موردنظر پیدا نشد یا قبلاً حذف شده است.",
            };
        }

        revalidatePath("/admin/contacts");

        return {
            success: true,
            message: "پیام با موفقیت حذف شد.",
        };

    } catch (err) {
        console.error("Delete contact error:", err);

        return {
            success: false,
            message: "خطایی هنگام حذف پیام رخ داد.",
        };
    }
};