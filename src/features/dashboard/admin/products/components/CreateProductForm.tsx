"use client";


import Input from "@/components/ui/Input";
import SelectBox from "@/components/ui/SelectBox";
import ProductUploadImage from "@/features/dashboard/admin/categories/components/ui/ProductUploadImage";
import Button from "@/components/ui/Button";
import ProductAttributes from "@/features/dashboard/admin/products/components/ProductAttributes";
import { useActionState } from "react";
import { createProduct } from "@/features/dashboard/admin/products/actions/product";
import { ProductState } from "@/features/dashboard/admin/products/types/poroduct.type";

const initialState  : ProductState= {
    success: false,
    message: "",
    errors: {},
    values: {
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
    },
};

const CreateProductForm = () => {
    const [state, formAction, isPending] = useActionState(createProduct, initialState);

    return (
        <form action={formAction}>
            <div className="grid md:grid-cols-5 gap-4">

                <div className="md:col-span-3 border border-border-strong rounded-xl md:sticky top-3 p-5 space-y-5">

                    <Input
                        name="title"
                        label="نام محصول"
                        placeHolder="مثال: قهوه اسپرسو روبوستا اندونزی"
                    />

                    <Input
                        textarea
                        name="shortDescription"
                        label="توضیحات کوتاه"
                        className="max-h-30!"
                        placeHolder="معرفی کوتاهی از محصول بنویسید..."
                    />

                    <Input
                        name="brand"
                        label="برند"
                        placeHolder="مثال: لاوازا"
                    />


                    <div className="flex items-center gap-x-3">
                        <SelectBox
                            name="category"
                            label="دسته‌بندی"
                            placeholder="انتخاب دسته‌بندی"
                            options={[]}
                        />

                        <SelectBox
                            name="subcategory"
                            label="زیردسته (اختیاری)"
                            placeholder="انتخاب زیردسته"
                            options={[]}
                        />
                    </div>


                    <div className="flex items-center gap-x-3">
                        <Input
                            name="price"
                            label="قیمت (تومان)"
                            placeHolder="مثال: ۴۵۰۰۰۰"
                        />

                        <Input
                            name="discountPercent"
                            label="میزان تخفیف (درصد)"
                            placeHolder="مثال: ۱۵"
                        />
                    </div>

                    <div className="flex items-center gap-x-3">
                        <Input
                            name="stock"
                            label="موجودی انبار"
                            placeHolder="مثال: ۲۵"
                        />

                        <Input
                            name="sku"
                            label="کد محصول (اختیاری)"
                            placeHolder="مثال: COF-ROB-001"
                        />
                    </div>

                    <Input
                        textarea
                        name="description"
                        label="توضیحات محصول"
                        className="min-h-50"
                        placeHolder="توضیحات کامل محصول، مشخصات و جزئیات آن را وارد کنید..."
                    />

                    <div className="flex-between gap-x-3">
                        <label
                            htmlFor="draft"
                            className="cursor-pointer w-full"
                        >
                            <input
                                type="radio"
                                name="status"
                                id="draft"
                                value="draft"
                                defaultChecked
                                className="peer sr-only"
                            />


                            <div
                                className="rounded-xl select-none  flex-center flex-col gap-2 px-4 h-40 border border-border-strong peer-checked:border-3 peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary transition-colors ">
                                <span>پیش‌نویس</span>
                                <span className="hidden md:inline text-xs text-center leading-5.5">محصول هنوز در فروشگاه نمایش داده نمی‌شود.</span>
                            </div>

                        </label>

                        <label
                            htmlFor="published"
                            className="cursor-pointer w-full"
                        >
                            <input
                                type="radio"
                                name="status"
                                id="published"
                                value="published"
                                className="peer sr-only"
                            />

                            <div
                                className="rounded-xl flex-center select-none  flex-col gap-2 px-4 h-40 border border-border-strong peer-checked:border-3 peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary transition-colors ">
                                <span>انتشار</span>
                                <span className="hidden md:inline text-xs text-center leading-5.5">محصول در فروشگاه برای کاربران نمایش داده می‌شود.</span>
                            </div>

                        </label>
                        <label
                            htmlFor="archived"
                            className="cursor-pointer w-full"
                        >
                            <input
                                type="radio"
                                name="status"
                                id="archived"
                                value="archived"
                                className="peer sr-only"
                            />

                            <div
                                className="rounded-xl flex-center select-none flex-col gap-2 px-4 h-40 border border-border-strong peer-checked:border-3 peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary transition-colors ">
                                <span>آرشیو</span>
                                <span
                                    className="hidden md:inline text-xs text-center leading-5.5">محصول از نمایش در فروشگاه مخفی می‌شود</span>
                            </div>

                        </label>
                    </div>


                    <ProductUploadImage />


                </div>

                <ProductAttributes />

            </div>

            <Button className="mb-14 mt-6 md:mb-0 md:mt-8 w-full" size="lg">
                ایجاد محصول
            </Button>

        </form>
    );
};

export default CreateProductForm;