import Input from "@/components/ui/Input";
import { SearchIcon } from "lucide-react";
import DashboardHeaderAction from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderAction";
import CreateCategoryForm from "@/features/dashboard/admin/categories/components/CreateCategoryForm";
import Table from "@/components/common/table/Table";
import TableHeader from "@/components/common/table/TableHeader";
import TableRow from "@/components/common/table/TableRow";
import TableHead from "@/components/common/table/TableHead";
import TableBody from "@/components/common/table/TableBody";
import TableCell from "@/components/common/table/TableCell";
import CategoryActions from "@/features/dashboard/admin/categories/components/CategoryActions";

const Page = () => {
    return (
        <div className="space-y-8">

           <DashboardHeaderAction showHeaderSection buttonTitle="ایجاد دسته بندی" desc="دسته‌بندی‌های فروشگاه را ایجاد، ویرایش و سازمان‌دهی کنید." title="مدیریت دسته بندی ها" dialogTitle="ایجاد دسته بندی جدید">

               <CreateCategoryForm/>

           </DashboardHeaderAction>

            <Input className="h-13!" icon={<SearchIcon />} placeHolder="جستجو در دسته بندی ها ..." name="search" />



            <div className="border border-border-strong rounded-xl overflow-hidden">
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
                        <TableRow>
                            <TableCell>قهوه</TableCell>
                            <TableCell>coffee</TableCell>
                            <TableCell>22</TableCell>
                            <TableCell>فعال</TableCell>
                            <TableCell>
                                <CategoryActions/>
                            </TableCell>
                        </TableRow>




                    </TableBody>


                </Table>
            </div>



        </div>
    );
};

export default Page;
