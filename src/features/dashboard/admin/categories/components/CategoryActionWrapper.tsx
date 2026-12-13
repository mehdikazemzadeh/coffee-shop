import CreateCategoryAction from "@/features/dashboard/admin/categories/components/CreateCategoryAction";
import { getParentCategories } from "@/features/dashboard/admin/categories/data/category";
import { io } from "next/cache";

const CategoryActionWrapper = async () => {
    await io()

    const parentCategories = await getParentCategories();

    console.log("Wrapper:", parentCategories);

    return (
        <CreateCategoryAction parentCategories={parentCategories}/>
    );
};

export default CategoryActionWrapper;