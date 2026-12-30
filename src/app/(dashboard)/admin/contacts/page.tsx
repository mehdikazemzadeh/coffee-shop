
import { getContacts } from "@/features/contact/data/contact";
import ContactsManager from "@/features/dashboard/admin/contacts/components/ContactsManager";


type SearchParams = {
    filter?: "all" | "read" | "unread";
};

type PageProps = {
    searchParams: Promise<SearchParams>;
};

const Page = async ({searchParams}: PageProps) => {

    const params = await searchParams;
    const contacts = await getContacts(params);

    return <ContactsManager contacts={contacts} />;
};

export default Page;