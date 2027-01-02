import Table from "@/components/common/table/Table";
import TableRow from "@/components/common/table/TableRow";
import TableHeader from "@/components/common/table/TableHeader";
import TableHead from "@/components/common/table/TableHead";
import TableBody from "@/components/common/table/TableBody";
import TableCell from "@/components/common/table/TableCell";
import { Ban } from "lucide-react";

const UsersTable = () => {
    return (
        <Table>

            <TableHeader>
                <TableRow>
                    <TableHead>کاربر</TableHead>
                    <TableHead>ایمیل</TableHead>
                    <TableHead>شماره تلفن</TableHead>
                    <TableHead>نقش</TableHead>
                    <TableHead>وضعیت</TableHead>
                    <TableHead>تاریخ ثبت‌نام</TableHead>
                    <TableHead className="text-left">عملیات</TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                <TableRow>
                    <TableCell>علی محمدی</TableCell>
                    <TableCell>ali@example.com</TableCell>
                    <TableCell dir="ltr">09123456789</TableCell>
                    <TableCell>
            <span
                className="rounded-full px-2.5 py-1.5 text-xs font-medium bg-blue-500/10 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300">
                کاربر عادی
            </span>
                    </TableCell>
                    <TableCell>
            <span
                className="rounded-full px-2.5 py-1.5 text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
                فعال
            </span>
                    </TableCell>
                    <TableCell>۱۴۰۵/۱۰/۱۲</TableCell>
                    <TableCell>...</TableCell>
                </TableRow>

                <TableRow>
                    <TableCell>رضا احمدی</TableCell>
                    <TableCell>reza@example.com</TableCell>
                    <TableCell dir="ltr">09187654321</TableCell>
                    <TableCell>
            <span
                className="rounded-full px-2.5 py-1.5 text-xs font-medium bg-violet-500/10 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300">
                فروشنده
            </span>
                    </TableCell>
                    <TableCell>
            <span
                className="rounded-full px-2.5 py-1.5 text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
                فعال
            </span>
                    </TableCell>
                    <TableCell>۱۴۰۵/۱۰/۰۸</TableCell>
                    <TableCell>...</TableCell>
                </TableRow>

                <TableRow>
                    <TableCell>سارا کریمی</TableCell>
                    <TableCell>sara@example.com</TableCell>
                    <TableCell dir="ltr">09351234567</TableCell>
                    <TableCell>
            <span
                className="rounded-full px-2.5 py-1.5 text-xs font-medium bg-amber-500/10 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
                ادمین
            </span>
                    </TableCell>
                    <TableCell>
            <span
                className="rounded-full px-2.5 py-1.5 text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
                فعال
            </span>
                    </TableCell>
                    <TableCell>۱۴۰۵/۰۹/۲۵</TableCell>
                    <TableCell>...</TableCell>
                </TableRow>

                <TableRow>
                    <TableCell>
                        <div className="flex items-center gap-2">
                            <Ban className="size-4 shrink-0 text-red-500" />
                            <span>مهدی رضایی</span>
                        </div>
                    </TableCell>
                    <TableCell>mehdi@example.com</TableCell>
                    <TableCell dir="ltr">09129876543</TableCell>
                    <TableCell>
            <span
                className="rounded-full px-2.5 py-1.5 text-xs font-medium bg-blue-500/10 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300">
                کاربر عادی
            </span>
                    </TableCell>
                    <TableCell>
            <span
                className="rounded-full px-2.5 py-1.5 text-xs font-medium bg-red-500/10 text-red-700 dark:bg-red-400/15 dark:text-red-300">
                مسدود شده
            </span>
                    </TableCell>
                    <TableCell>۱۴۰۵/۰۹/۱۸</TableCell>
                    <TableCell>...</TableCell>
                </TableRow>

                <TableRow>
                    <TableCell>امیر حسینی</TableCell>
                    <TableCell>amir@example.com</TableCell>
                    <TableCell dir="ltr">09901234567</TableCell>
                    <TableCell>
            <span
                className="rounded-full px-2.5 py-1.5 text-xs font-medium bg-violet-500/10 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300">
                فروشنده
            </span>
                    </TableCell>
                    <TableCell>
            <span
                className="rounded-full px-2.5 py-1.5 text-xs font-medium bg-zinc-500/10 text-zinc-600 dark:bg-zinc-400/15 dark:text-zinc-300">
                غیرفعال
            </span>
                    </TableCell>
                    <TableCell>۱۴۰۵/۰۹/۱۰</TableCell>
                    <TableCell>...</TableCell>
                </TableRow>
            </TableBody>

        </Table>
    );
};

export default UsersTable;