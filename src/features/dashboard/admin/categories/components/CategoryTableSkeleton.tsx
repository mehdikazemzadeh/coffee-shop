import TableBody from "@/components/common/table/TableBody";
import TableRow from "@/components/common/table/TableRow";
import TableCell from "@/components/common/table/TableCell";
import Skeleton from "@/components/ui/Skeleton";

const CategoryTableSkeleton = () => {
    return (
        <TableBody>
            {Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                    {/* نام دسته‌بندی */}
                    <TableCell>
                        <Skeleton className="h-4 w-28 rounded-md" />
                    </TableCell>

                    {/* اسلاگ */}
                    <TableCell>
                        <Skeleton className="h-4 w-24 rounded-md" />
                    </TableCell>

                    {/* تعداد محصولات */}
                    <TableCell>
                        <Skeleton className="h-4 w-8 rounded-md" />
                    </TableCell>

                    {/* وضعیت */}
                    <TableCell>
                        <Skeleton className="h-7 w-16 rounded-full" />
                    </TableCell>

                    {/* عملیات */}
                    <TableCell>
                        <div className="flex items-center gap-2">
                            <Skeleton className="size-9 rounded-lg" />
                            <Skeleton className="size-9 rounded-lg" />
                        </div>
                    </TableCell>
                </TableRow>
            ))}
        </TableBody>
    );
};

export default CategoryTableSkeleton;
