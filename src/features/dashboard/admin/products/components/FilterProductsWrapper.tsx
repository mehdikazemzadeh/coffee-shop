import FilterProducts from "@/features/dashboard/admin/products/components/FilterProducts";
import { getCategories } from "@/features/dashboard/admin/categories/data/category";
import { connection } from "next/server";

const FilterProductsWrapper = async () => {

    await connection()

    const categories = await getCategories();

    const parentCategories = categories.filter((category) => !category.parent);


    return (
        <FilterProducts categories={parentCategories} />
    );
};

export default FilterProductsWrapper;