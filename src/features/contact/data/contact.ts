import { connectToDb } from "@/lib/db/db";
import Contact from "@/models/Contact";
import { requireAdmin } from "@/lib/auth/auth-guard";

export const getContacts = async ()  => {

    await requireAdmin()
    await connectToDb()

    const contacts = await Contact.find().sort({createdAt: -1}).lean()

    return contacts.map((contact) => ({
        id: contact._id.toString(),
        name: contact.name,
        phone: contact.phone,
        email: contact.email,
        subject: contact.subject,
        content: contact.content,
        isRead: contact.isRead,
        createdAt: contact.createdAt
    }))

}