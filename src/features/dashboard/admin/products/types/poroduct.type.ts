import { ProductFormValues } from "@/features/dashboard/admin/products/schema/product.schema";

export type ProductImage = {
    fileId: string;
    url: string;
    name: string;
    width: number;
    height: number;
};

export type ProductCategory = {
    id: string;
    label: string;
};

export type Product = {
    id: string;
    title: string;
    slug: string;
    category: ProductCategory;
    subcategory: ProductCategory | null;
    brand: string;
    shortDescription: string;
    description: string;
    images: ProductImage[];
    price: number;
    discountPercent: number;
    stock: number;
    sku: string;
    attributes: {
        name: string;
        value: string;
    }[];
    status: "draft" | "published" | "archived";
    publishedAt: Date | null;
    createdAt: Date | null;
};

export type ProductErrors = Partial<
    Record<keyof ProductFormValues | "slug", string[]>
>;

export type ProductState = {
    success: boolean;
    message: string;
    errors?: ProductErrors;
    values: Partial<ProductFormValues> | null;
};
export type ProductDetails = {
    id: string;
    title: string;
    slug: string;
    category: {
        id: string;
        label: string;
    };
    subcategory: {
        id: string;
        label: string;
    } | null;
    brand: string;
    shortDescription: string;
    description: string;
    images: ProductImage[];
    price: number;
    discountPercent: number;
    stock: number;
    sku: string;
    attributes: {
        name: string;
        value: string;
    }[];
    status: "draft" | "published" | "archived";
    publishedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
};