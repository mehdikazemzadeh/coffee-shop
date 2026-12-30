
import { getContacts } from "@/features/contact/data/contact";
import ContactsManager from "@/features/dashboard/admin/contacts/components/ContactsManager";

const Page = async () => {

    const contacts = await getContacts();



    return <ContactsManager contacts={contacts} />;
};

export default Page;