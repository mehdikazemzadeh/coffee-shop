"use client";

import Input from "@/components/ui/Input";
import SelectBox from "@/components/ui/SelectBox";
import ProductUploadImage from "@/features/dashboard/admin/categories/components/ui/ProductUploadImage";
import Button from "@/components/ui/Button";
import ProductAttributes from "@/features/dashboard/admin/products/components/ProductAttributes";
import { useActionState, useEffect, useState } from "react";
import { createProduct } from "@/features/dashboard/admin/products/actions/product";
import { ProductState } from "@/features/dashboard/admin/products/types/poroduct.type";
import { toast } from "sonner";
import { ProductFormValues } from "@/features/dashboard/admin/products/schema/product.schema";
import BouncingDots from "@/components/ui/loading/BouncingDots";
import ImageUploader from "@/components/ui/ImageUploader";
import { ImageAsset } from "@/types/image";

const initialValues: ProductFormValues = {
    title: "",
    category: "",
    subcategory: null,
    brand: "",
    shortDescription: "",
    description: "",
    images: [],
    price: 0,
    discountPercent: 0,
    stock: 0,
    sku: "",
    attributes: [],
    status: "draft",
    publishedAt: null,
};

const initialState: ProductState = {
    success: false,
    message: "",
    errors: {},
    values: initialValues,
};

type Props = {
    categories: {
        id: string;
        title: string;
        slug: string;
        subCategories: {
            id: string;
            title: string;
            slug: string;
        }[];
    }[];
};

export type ProductAttribute = {
    id: string;
    name: string;
    value: string;
};

const CreateProductForm = ({ categories }: Props) => {
    const [state, formAction, isPending] = useActionState(
        createProduct,
        initialState,
    );
    const [values, setValues] = useState<ProductFormValues>(initialValues);

    useEffect(() => {
        if (!state.values) return;

        setValues({
            ...initialValues,
            ...state.values,
            attributes: (state.values.attributes ?? []).map((attribute) => ({
                ...attribute,
                id: crypto.randomUUID(),
            })),
        });
    }, [state.values]);

    useEffect(() => {
        if (!state.message) return;

        if (state.success) {
            toast.success(state.message);
        } else {
            toast.error(state.message);
        }
    }, [state.success, state.message]);

    const handleChange = <K extends keyof ProductFormValues>(
        name: K,
        value: ProductFormValues[K],
    ) => {
        setValues((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    const handleNumberChange = (
        name: "price" | "discountPercent" | "stock",
        value: string,
    ) => {
        const numberValue = Number(value);

        handleChange(
            name,
            value.trim() === "" || !Number.isFinite(numberValue)
                ? 0
                : numberValue,
        );
    };

    const selectedCategory = categories.find(
        (category) => category.id === values?.category,
    );

    const subCategories = selectedCategory?.subCategories ?? [];

    return (
        <form action={formAction}>
            <div className="grid gap-4 md:grid-cols-5">
                <div className="border-border-strong top-3 space-y-5 rounded-xl border p-5 md:sticky md:col-span-3">
                    <Input
                        name="title"
                        label="نام محصول"
                        placeHolder="مثال: قهوه اسپرسو روبوستا اندونزی"
                        onChange={(value) => handleChange("title", value)}
                        value={values?.title ?? ""}
                        error={state.errors?.title?.[0]}
                    />

                    <Input
                        textarea
                        name="shortDescription"
                        label="توضیحات کوتاه"
                        className="max-h-30!"
                        placeHolder="معرفی کوتاهی از محصول بنویسید..."
                        onChange={(value) =>
                            handleChange("shortDescription", value)
                        }
                        value={values?.shortDescription ?? ""}
                        error={state.errors?.shortDescription?.[0]}
                    />

                    <Input
                        name="brand"
                        label="برند"
                        placeHolder="مثال: لاوازا"
                        onChange={(value) => handleChange("brand", value)}
                        value={values?.brand ?? ""}
                        error={state.errors?.brand?.[0]}
                    />

                    <div className="flex items-center gap-x-3">
                        <SelectBox
                            name="category"
                            label="دسته‌بندی"
                            placeholder="انتخاب دسته‌بندی"
                            onChange={(value) => {
                                setValues((prev) => ({
                                    ...prev,
                                    category: value,
                                    subcategory: null,
                                }));
                            }}
                            value={values?.category}
                            error={state.errors?.category?.[0]}
                            options={categories.map((category) => ({
                                label: category.title,
                                value: category.id,
                            }))}
                            emptyText="دسته‌بندی‌ای وجود ندارد."
                        />

                        <SelectBox
                            name="subcategory"
                            label="زیردسته (اختیاری)"
                            disabled={!values?.category}
                            placeholder="انتخاب زیردسته"
                            onChange={(value) => {
                                handleChange("subcategory", value || null);
                            }}
                            options={[
                                { label: "بدون زیردسته", value: "" },
                                ...subCategories.map((subCategory) => ({
                                    label: subCategory.title,
                                    value: subCategory.id,
                                })),
                            ]}
                            value={values?.subcategory ?? ""}
                            error={state.errors?.subcategory?.[0]}
                            emptyText="زیردسته ای وجود ندارد."
                        />
                    </div>

                    <div className="flex items-center gap-x-3">
                        <Input
                            name="price"
                            label="قیمت (تومان)"
                            placeHolder="مثال: ۴۵۰۰۰۰"
                            onChange={(value) =>
                                handleNumberChange("price", value)
                            }
                            value={values?.price ?? 0}
                            error={state.errors?.price?.[0]}
                        />

                        <Input
                            name="discountPercent"
                            label="میزان تخفیف (درصد)"
                            placeHolder="مثال: ۱۵"
                            onChange={(value) =>
                                handleNumberChange("discountPercent", value)
                            }
                            value={values?.discountPercent ?? 0}
                            error={state.errors?.discountPercent?.[0]}
                        />
                    </div>

                    <div className="flex items-center gap-x-3">
                        <Input
                            name="stock"
                            label="موجودی انبار"
                            placeHolder="مثال: ۲۵"
                            onChange={(value) =>
                                handleNumberChange("stock", value)
                            }
                            value={values?.stock ?? 0}
                            error={state.errors?.stock?.[0]}
                        />

                        <Input
                            name="sku"
                            label="کد محصول (اختیاری)"
                            placeHolder="مثال: COF-ROB-001"
                            onChange={(value) => handleChange("sku", value)}
                            value={values?.sku ?? ""}
                            error={state.errors?.sku?.[0]}
                        />
                    </div>

                    <Input
                        textarea
                        name="description"
                        label="توضیحات محصول"
                        className="min-h-50"
                        placeHolder="توضیحات کامل محصول، مشخصات و جزئیات آن را وارد کنید..."
                        onChange={(value) => handleChange("description", value)}
                        value={values?.description ?? ""}
                        error={state.errors?.description?.[0]}
                    />

                    <div className="flex-between gap-x-3">
                        <label
                            htmlFor="draft"
                            className="w-full cursor-pointer"
                        >
                            <input
                                type="radio"
                                name="status"
                                id="draft"
                                value="draft"
                                checked={values.status === "draft"}
                                className="peer sr-only"
                                onChange={(event) =>
                                    handleChange(
                                        "status",
                                        event.currentTarget
                                            .value as ProductFormValues["status"],
                                    )
                                }
                            />

                            <div className="flex-center border-border-strong peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary h-40 flex-col gap-2 rounded-xl border px-4 transition-colors select-none peer-checked:border-3">
                                <span>پیش‌نویس</span>
                                <span className="hidden text-center text-xs leading-5.5 md:inline">
                                    محصول هنوز در فروشگاه نمایش داده نمی‌شود.
                                </span>
                            </div>
                        </label>

                        <label
                            htmlFor="published"
                            className="w-full cursor-pointer"
                        >
                            <input
                                type="radio"
                                name="status"
                                id="published"
                                value="published"
                                className="peer sr-only"
                                checked={values.status === "published"}
                                onChange={(event) =>
                                    handleChange(
                                        "status",
                                        event.currentTarget
                                            .value as ProductFormValues["status"],
                                    )
                                }
                            />

                            <div className="flex-center border-border-strong peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary h-40 flex-col gap-2 rounded-xl border px-4 transition-colors select-none peer-checked:border-3">
                                <span>انتشار</span>
                                <span className="hidden text-center text-xs leading-5.5 md:inline">
                                    محصول در فروشگاه برای کاربران نمایش داده
                                    می‌شود.
                                </span>
                            </div>
                        </label>
                        <label
                            htmlFor="archived"
                            className="w-full cursor-pointer"
                        >
                            <input
                                type="radio"
                                name="status"
                                id="archived"
                                value="archived"
                                className="peer sr-only"
                                checked={values.status === "archived"}
                                onChange={(event) =>
                                    handleChange(
                                        "status",
                                        event.currentTarget
                                            .value as ProductFormValues["status"],
                                    )
                                }
                            />

                            <div className="flex-center border-border-strong peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary h-40 flex-col gap-2 rounded-xl border px-4 transition-colors select-none peer-checked:border-3">
                                <span>آرشیو</span>
                                <span className="hidden text-center text-xs leading-5.5 md:inline">
                                    محصول از نمایش در فروشگاه مخفی می‌شود
                                </span>
                            </div>
                        </label>
                    </div>

                    <ImageUploader
                        value={values.images}
                        onChange={(images) => handleChange("images", images)}
                        folder="/products"
                        maxFiles={8}
                        disabled={isPending}
                    />

                    <input
                        type="hidden"
                        name="images"
                        value={JSON.stringify(values.images)}
                        readOnly
                    />
                </div>

                <input
                    type="hidden"
                    name="attributes"
                    value={JSON.stringify(
                        values.attributes.map(({ name, value }) => ({
                            name,
                            value,
                        })),
                    )}
                    readOnly
                />
                <ProductAttributes
                    attributes={
                        values.attributes as (ProductFormValues["attributes"][number] & {
                            id: string;
                        })[]
                    }
                    onChange={(attributes) =>
                        handleChange("attributes", attributes)
                    }
                />
            </div>

            <Button
                type="submit"
                className="mt-6 mb-14 w-full md:mt-8 md:mb-0"
                size="lg"
            >
                {isPending ? <BouncingDots /> : "ایجاد محصول"}
            </Button>
        </form>
    );
};

export default CreateProductForm;
