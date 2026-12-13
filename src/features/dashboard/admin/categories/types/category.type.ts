import { CategoryFormValues } from "@/features/dashboard/admin/categories/schemas/category.schema";

export type Category = {
    id: string;
    title: string;
    slug: string;
    parent: string | null;
    sortOrder: number;
    description: string;
    isActive: boolean;
};

export type CategoryState = {
    success: boolean;
    message: string;
    errors?: Partial<Record<keyof CategoryFormValues, string[]>>;
    values?: Partial<CategoryFormValues> | null;
};

export type UpdateCategoryFormProps = {
    category: Category;
    closeDialog: () => void;
};

export type DeleteFormProps = {
    category: Category;
    closeDialog: () => void;
    onConfirm: () => void;
};
