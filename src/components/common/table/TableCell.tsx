import React from "react";

type TableCellProps = React.ComponentProps<"td">;

const TableCell = ({ className = "", children, ...props }: TableCellProps) => (
    <td
        className={`whitespace-nowrap px-4 py-4 text-right align-middle ${className}`}
        {...props}
    >
        {children}
    </td>
);

export default TableCell;