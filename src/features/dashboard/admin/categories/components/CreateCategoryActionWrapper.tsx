import CreateCategoryAction from "@/features/dashboard/admin/categories/components/CreateCategoryAction";
import { getParentCategories } from "@/features/dashboard/admin/categories/data/category";
import { io } from "next/cache";

const CreateCategoryActionWrapper = async () => {
    await io()

    const parentCategories = await getParentCategories();


    return (
        <CreateCategoryAction parentCategories={parentCategories}/>
    );
};

export default CreateCategoryActionWrapper;