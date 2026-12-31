import { getCategories } from "@/features/dashboard/admin/categories/data/category";
import TableCell from "@/components/common/table/TableCell";
import TableRow from "@/components/common/table/TableRow";
import TableBody from "@/components/common/table/TableBody";
import CategoryActions from "@/features/dashboard/admin/categories/components/CategoryActions";
import { connection } from "next/server";
import Table from "@/components/common/table/Table";
import { Fragment } from "react";
import TableHeader from "@/components/common/table/TableHeader";
import TableHead from "@/components/common/table/TableHead";
import TableEmpty from "@/components/common/table/TableEmpty";
import { CornerDownLeft, FolderOpen } from "lucide-react";
import product from "@/models/Product";

type CategoryTableProps = {
    search?: string;
}

const CategoryTable = async ({search}: CategoryTableProps) => {
    await connection();

    const categories = await getCategories({ search });

    const parentCategories = categories.filter((category) => !category.parent);
    const subCategories = categories.filter((category) => category.parent);

    const parentCategoryOptions = parentCategories.map((category) => ({
        label: category.title,
        value: category.id,
    }));

    if (!categories.length) {
        return (
            <TableEmpty
                title="هیچ دسته بندی پیدا نشد."
                icon={FolderOpen}
            />
        )
    }

    return (
        <>
            {categories.length > 0 ? (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>نام دسته‌بندی</TableHead>
                            <TableHead>اسلاگ</TableHead>
                            <TableHead>تعداد محصولات</TableHead>
                            <TableHead>وضعیت</TableHead>
                            <TableHead className="w-50">عملیات</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {parentCategories.map((category) => {
                            const children = subCategories.filter(
                                (subCategory) =>
                                    subCategory.parent === category.id,
                            );

                            return (
                                <Fragment key={category.id}>
                                    <TableRow className="font-bold">
                                        <TableCell>{category.title}</TableCell>
                                        <TableCell>{category.slug}</TableCell>
                                        <TableCell>22</TableCell>
                                        <TableCell>
                                            {category.isActive ? (
                                                <span className="rounded-full bg-green-600/10 px-2.5 py-1.5 text-green-600 select-none">
                                                    فعال
                                                </span>
                                            ) : (
                                                <span className="rounded-full bg-slate-500/10 px-2.5 py-1.5 text-slate-500 select-none dark:bg-slate-300/10 dark:text-slate-300">
                                                    غیرفعال
                                                </span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <CategoryActions
                                                parentCategories={
                                                    parentCategoryOptions
                                                }
                                                category={category}
                                            />
                                        </TableCell>
                                    </TableRow>

                                    {children.map((subCategory) => (
                                        <TableRow key={subCategory.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-2 pr-8">
                                                    <CornerDownLeft className="text-muted-foreground size-4" />

                                                    <span>
                                                        {subCategory.title}
                                                    </span>
                                                </div>
                                            </TableCell>

                                            <TableCell>
                                                {subCategory.slug}
                                            </TableCell>
                                            <TableCell>22</TableCell>
                                            <TableCell>
                                                {subCategory.isActive ? (
                                                    <span className="rounded-full bg-green-600/10 px-2.5 py-1.5 text-green-600 select-none">
                                                        فعال
                                                    </span>
                                                ) : (
                                                    <span className="rounded-full bg-slate-500/10 px-2.5 py-1.5 text-slate-500 select-none dark:bg-slate-300/10 dark:text-slate-300">
                                                        غیرفعال
                                                    </span>
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <CategoryActions
                                                    parentCategories={
                                                        parentCategoryOptions
                                                    }
                                                    category={subCategory}
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </Fragment>
                            );
                        })}
                    </TableBody>
                </Table>
            ) : (
                <TableEmpty
                    title="هنوز دسته‌بندی‌ای ایجاد نشده است."
                    icon={FolderOpen}
                />
            )}
        </>
    );
};

export default CategoryTable;
