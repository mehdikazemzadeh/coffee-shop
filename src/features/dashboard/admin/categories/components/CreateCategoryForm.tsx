import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

const CreateCategoryForm = () => {
    return (
        <form className="w-full rounded-xl">

            <div className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-5 md:gap-y-6">


                <div className="grid grid-cols-1 gap-x-3 gap-y-6 sm:grid-cols-2 ">

                    <Input
                        label="نام دسته‌بندی"
                        name="title"
                        // onChange={(value) => handleChange("title", value)}
                        // value={values?.title ?? ""}
                        // error={state.errors?.title?.[0]}
                        placeHolder="مثال: قهوه دمی"
                    />

                    <Input
                        label="اسلاگ"
                        name="slug"

                        // onChange={(value) => handleChange("slug", value)
                        // value={values?.slug ?? ""}
                        // error={state.errors?.slug?.[0]}
                        placeHolder="مثال: brewed-coffee"
                    />

                    <Input
                        label="دسته‌بندی والد"
                        name="parentCategory"
                        // onChange={(value) => handleChange("parentCategory", value)}
                        // value={values?.parentCategory ?? ""}
                        placeHolder="انتخاب دسته‌بندی والد"
                    />

                    <Input
                        label="ترتیب نمایش"
                        name="sortOrder"
                        // onChange={(value) => handleChange("sortOrder", value)}
                        // value={values?.sortOrder ?? "0"}
                        // error={state.errors?.sortOrder?.[0]}
                        placeHolder="مثال: 1"
                    />

                </div>

                <Input
                    label="توضیحات"
                    name="description"
                    textarea
                    className="max-h-22"
                    // onChange={(value) => handleChange("description", value)}
                    // value={values?.description ?? ""}
                    // error={state.errors?.description?.[0]}
                    placeHolder="توضیحات دسته‌بندی را وارد کنید..."
                />

                <label className="flex w-fit cursor-pointer items-center gap-3">
                    <input
                        type="checkbox"
                        name="isActive"
                        // checked={values?.isActive ?? true}
                        // onChange={(e) => handleChange("isActive", e.target.checked)}
                        className="size-4 accent-primary"
                    />
                    <span className="text-sm">فعال بودن دسته‌بندی</span>
                </label>

            </div>

            <div className="mt-6" >
                <Button type="submit" size="lg" fullWidth>
                    ایجاد دسته بندی
                </Button>
            </div>

        </form>
    );
};

export default CreateCategoryForm;