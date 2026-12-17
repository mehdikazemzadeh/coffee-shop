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


export type ProductErrors = Partial<
    Record<keyof ProductFormValues | "slug", string[]>
>;




export type ProductState = {
    success: boolean;
    message: string;
    errors?: ProductErrors;
    values: Partial<ProductFormValues> | null;
}