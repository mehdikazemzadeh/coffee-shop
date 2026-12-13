import { getCategories } from "@/features/dashboard/admin/categories/data/category";
import TableCell from "@/components/common/table/TableCell";
import TableRow from "@/components/common/table/TableRow";
import TableBody from "@/components/common/table/TableBody";
import CategoryActions from "@/features/dashboard/admin/categories/components/CategoryActions";
import { connection } from "next/server";
import Table from "@/components/common/table/Table";
import { Suspense } from "react";
import CategoryTableSkeleton from "@/features/dashboard/admin/categories/components/CategoryTableSkeleton";
import TableHeader from "@/components/common/table/TableHeader";
import TableHead from "@/components/common/table/TableHead";
import TableEmpty from "@/components/common/table/TableEmpty";
import { FolderOpen } from "lucide-react";

const CategoryTable = async () => {

    await connection();

    const categories = await getCategories();

    const parentCategories = categories.filter((category) => !category.parent);
    const subCategories = categories.filter((category) => category.parent);


    return (
        <>
            {
                categories.length > 0 ? (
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
                            {
                                parentCategories.map((category) => (
                                    <TableRow key={category.id}>
                                        <TableCell>{category.title}</TableCell>
                                        <TableCell>{category.slug}</TableCell>
                                        <TableCell>22</TableCell>
                                        <TableCell>
                                            {
                                                category.isActive ? (
                                                    <span
                                                        className="px-2.5 select-none py-1.5 rounded-full bg-green-600/10 text-green-600">فعال</span>
                                                ) : (
                                                    <span
                                                        className="px-2.5 py-1.5 select-none rounded-full bg-slate-500/10 text-slate-500 dark:bg-slate-300/10 dark:text-slate-300">غیرفعال</span>
                                                )
                                            }
                                        </TableCell>
                                        <TableCell>
                                            <CategoryActions category={category} />
                                        </TableCell>
                                    </TableRow>
                                ))

                            }

                        </TableBody>

                    </Table>
                ) : (
                    <TableEmpty
                        title="هنوز دسته‌بندی‌ای ایجاد نشده است."
                        icon={FolderOpen}
                    />
                )
            }



        </>


    );
};

export default CategoryTable;