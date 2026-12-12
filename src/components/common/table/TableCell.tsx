import React from "react";

type TableCellProps = React.ComponentProps<"td">;

const TableCell = ({ className = "", children, ...props }: TableCellProps) => (
    <td
        className={`px-4 py-4 text-right align-middle whitespace-nowrap ${className}`}
        {...props}
    >
        {children}
    </td>
);

export default TableCell;
