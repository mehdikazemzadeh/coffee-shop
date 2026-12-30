import { ContactFormValues } from "@/features/contact/schemas/contact.schema";

export type ContactType = {
    id: string;
    name: string;
    phone: number;
    email: string;
    subject: string;
    content: string;
    isRead: boolean;
    createdAt: Date;
}
export type ContactsType = ContactType[];

export type ContactsState = {
    success: boolean;
    message: string;
    errors?: Partial<Record<keyof ContactFormValues, string[]>>;
    values?: Partial<ContactFormValues> | null;
}