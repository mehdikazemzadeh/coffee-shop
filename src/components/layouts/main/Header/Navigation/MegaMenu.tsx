import "server-only";

import MegaMenuClient from "./MegaMenuClient";
import { getActiveCategories } from "@/features/dashboard/admin/categories/data/category";
import { connection } from "next/server";

const MegaMenu = async () => {
    await connection();

    const categories = await getActiveCategories();

    return <MegaMenuClient categories={categories} />;
};

export default MegaMenu;
