import { connectToDb } from "@/lib/db/db";
import Category from "@/models/Category";
import { QueryFilter } from "mongoose";

const formatCategories = (categories: any[]) => {
    return categories.map((category) => ({
        id: category._id.toString(),
        title: category.title,
        slug: category.slug,
        parent: category.parent?.toString() || null,
        sortOrder: category.sortOrder ?? 0,
        description: category.description || "",
        isActive: category.isActive,
    }));
};

type GetCategoriesParams = {
    search?: string;
}

export const getCategories = async ({ search }: GetCategoriesParams = {}) => {
    await connectToDb();
        const query: QueryFilter<typeof Category> = {};

    if (search?.trim()) {
        const keyword = search.trim();

        const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const searchConditions: QueryFilter<typeof Category>[] = [
            { title: { $regex: escapedKeyword, $options: "i" } },
            { slug: { $regex: escapedKeyword, $options: "i" } },
        ];

        if (/^[a-f\d]{24}$/i.test(escapedKeyword)) {
            searchConditions.push({ _id: keyword } as never);
        }
        query.$or = searchConditions;
    }

    const categories = await Category.find(query).sort({ createdAt: -1 }).lean();

    return formatCategories(categories);
};
export const getActiveCategories = async () => {
    await connectToDb();

    const categories = await Category.find({ isActive: true })
        .select("_id title slug parent")
        .lean();

    const parentCategories = categories.filter((category) => !category.parent);

    return parentCategories.map((category) => ({
        id: category._id.toString(),
        title: category.title,
        slug: category.slug,
        subCategories: categories
            .filter(
                (subCategory) =>
                    subCategory.parent?.toString() === category._id.toString(),
            )
            .map((subCategory) => ({
                id: subCategory._id.toString(),
                title: subCategory.title,
                slug: subCategory.slug,
            })),
    }));
};

export const getParentCategories = async () => {
    await connectToDb();

    const categories = await Category.find({ parent: null })
        .select("_id title")
        .lean();

    return categories.map((category) => ({
        label: category.title,
        value: category._id.toString(),
    }));
};
