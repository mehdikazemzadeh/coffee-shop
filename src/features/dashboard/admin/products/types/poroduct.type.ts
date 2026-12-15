import { ProductFormValues } from "@/features/dashboard/admin/products/schema/product.schema";

export type Product = {
    id: string;
    title: string;
    slug: string;
    category: string;
    subcategory: string | null;
    brand: string;
    shortDescription: string;
    description: string;
    images: string[];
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
};

export type ProductState = {
    success: boolean;
    message: string;
    errors?: Partial<Record<keyof ProductFormValues, string[]>>;
    values: Partial<ProductFormValues> | null;
}