import { connectToDb } from "@/lib/db/db";
import Category from "@/models/Category";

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

export const getCategories = async () => {
    await connectToDb();

    const categories = await Category.find().sort({ createdAt: -1 }).lean();

    return formatCategories(categories);
};
export const getActiveCategories = async () => {
    await connectToDb();

    const categories = await Category.find({ isActive: true })
        .select("_id title slug parent")
        .lean();

    const parentCategories = categories.filter(
        (category) => !category.parent
    );

    return parentCategories.map((category) => ({
        id: category._id.toString(),
        title: category.title,
        slug: category.slug,
        subCategories: categories
            .filter(
                (subCategory) =>
                    subCategory.parent?.toString() ===
                    category._id.toString()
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
