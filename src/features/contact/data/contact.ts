import { connectToDb } from "@/lib/db/db";
import Contact from "@/models/Contact";
import { requireAdmin } from "@/lib/auth/auth-guard";


type GetContacts = {
    filter?: "all" | "read" | "unread";
}

export const getContacts = async ({ filter = "all" }: GetContacts) => {
    await requireAdmin();
    await connectToDb();

    const query = filter === "read" ? {isRead: true} : filter === "unread" ? {isRead: false} : {};

    const contacts = await Contact.find(query).sort({ createdAt: -1 }).lean();

    return contacts.map((contact) => ({
        id: contact._id.toString(),
        name: contact.name,
        phone: contact.phone,
        email: contact.email,
        subject: contact.subject,
        content: contact.content,
        isRead: contact.isRead,
        createdAt: contact.createdAt,
    }));

};