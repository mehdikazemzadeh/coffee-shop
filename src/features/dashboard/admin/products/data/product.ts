import { connectToDb } from "@/lib/db/db";
import { requireAdmin } from "@/lib/auth/auth-guard";
import Product from "@/models/Product";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/features/dashboard/admin/products/types/poroduct.type";

type GetAdminProductsParams = {
    search?: string;
    category?: string;
    status?: string;
    sort?: string;
};

export const getAdminProducts = async ({search, category, status, sort= "newest"}: GetAdminProductsParams = {}) => {
    await requireAdmin();
    await connectToDb();

    const filter: Record<string, unknown> = {};


    if (category) {
        filter.category = category;
    }

    // Status filter
    if (status) {
        filter.status = status;
    }

    // Search filter
    if (search?.trim()) {
        const keyword = search.trim();
        const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const searchConditions = [
            { title: { $regex: escapedKeyword, $options: "i" } },
            { sku: { $regex: escapedKeyword, $options: "i" } },
        ];

        if (/^[a-f\d]{24}$/i.test(escapedKeyword)) {
            searchConditions.push({ _id: escapedKeyword } as never);
        }

        filter.$or = searchConditions;
    }

    // Sort options
    const sortOptions = {
        newest: { createdAt: 1 },
        oldest: { createdAt: -1 },
        cheapest: { price: 1 },
        expensive: { price: -1 },
    } as const;

    const sortQuery =
        sortOptions[sort as keyof typeof sortOptions] ??
        sortOptions.newest;


    const products = await Product.find(filter).populate("category", "label")
        .populate("subcategory", "label").sort(sortQuery).lean();

    return products.map((product) => ({
        id: product._id.toString(),
        title: product.title,
        slug: product.slug,

        category: product.category && {
            id: product.category._id.toString(),
            label: product.category.label,
        },

        subcategory: product.subcategory ? {
            id: product.subcategory._id.toString(),
            label: product.subcategory.label,
        } : null,

        brand: product.brand,
        shortDescription: product.shortDescription,
        description: product.description,
        images: product.images,
        price: product.price,
        discountPercent: product.discountPercent,
        stock: product.stock,
        sku: product.sku,
        attributes: product.attributes,
        status: product.status,
        publishedAt: product.publishedAt,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
    }));
};

export const getPublishedProducts = async () => {
    await connection();

    await connectToDb();

    const products = await Product.find({
        status: "published",
        stock: { $gt: 0 },
    })
        .lean()
        .populate({
            path: "category",
            select: "title slug parent",
            populate: {
                path: "parent",
                select: "title slug",
            },
        })

    return products.map((product) => ({
        id: product._id.toString(),
        title: product.title,
        slug: product.slug,
        category: product.category?._id.toString() ?? "",
        subcategory: product.subcategory?.toString() ?? null,
        brand: product.brand,
        shortDescription: product.shortDescription,
        description: product.description,
        images: product.images,
        price: product.price,
        discountPercent: product.discountPercent,
        stock: product.stock,
        sku: product.sku,
        attributes: product.attributes,
        status: product.status,
        publishedAt: product.publishedAt,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
    }));
};


export const getProductStats = async () => {
    await connectToDb();

    const stats = await Product.aggregate([

        {
            $group: {
                _id: null,

                totalProducts: {
                    $sum: 1,
                },

                outOfStock: {
                    $sum: {
                        $cond: [
                            { $eq: ["stock", 0] },
                            1,
                            0,
                        ],
                    },
                },
                averageDiscount: {
                    $avg: "$discountPercent",
                },
            },
        },
    ]);

    const result = stats[0];

    return {
        totalProducts: result?.totalProducts ?? 0,
        outOfStock: result?.outOfStock ?? 0,
        averageDiscount: Math.round(result?.averageDiscount ?? 0),
    };

};

export const getProductById = async (productId: string):  Promise<ProductDetails> => {
    await connectToDb();

    const product = await Product.findOne({ _id: productId }).lean()
        .populate({
            path: "category",
            select: "title slug parent",
            populate: {
                path: "parent",
                select: "title slug",
            },
        });


    if (!product) return notFound();


    return {
        id: product._id.toString(),
        title: product.title,
        slug: product.slug,

        category: {
            id: product.category._id.toString(),
            label: product.category.label,
        },

        subcategory: product.subcategory ?  {
            id: product.subcategory._id.toString(),
            label: product.subcategory.label,
        } : null,

        brand: product.brand,
        shortDescription: product.shortDescription,
        description: product.description,
        images: product.images,
        price: product.price,
        discountPercent: product.discountPercent,
        stock: product.stock,
        sku: product.sku,
        attributes: product.attributes,
        status: product.status,
        publishedAt: product.publishedAt,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
    };

};