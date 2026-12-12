import React from "react";

type TableRowProps = React.ComponentProps<"tr">;

const TableRow = ({ className = "", children, ...props }: TableRowProps) => (
    <tr
        className={`border-border-default odd:bg-bg-surface w-full border-b transition-colors last:border-b-0 even:bg-black/5 hover:bg-black/10 dark:even:bg-black/15 ${className}`}
        {...props}
    >
        {children}
    </tr>
);

export default TableRow;
