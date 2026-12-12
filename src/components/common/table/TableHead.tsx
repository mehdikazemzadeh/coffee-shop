import React from "react";

type TableHeadProps = React.ComponentProps<"th">;

const TableHead = ({ className = "", children, ...props }: TableHeadProps) => (
    <th
        scope="col"
        className={`px-4 py-5 text-right font-semibold whitespace-nowrap select-none ${className}`}
        {...props}
    >
        {children}
    </th>
);

export default TableHead;
