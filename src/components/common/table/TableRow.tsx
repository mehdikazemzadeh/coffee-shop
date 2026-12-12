import React from "react";

type TableRowProps = React.ComponentProps<"tr">;

const TableRow = ({ className = "", children, ...props }: TableRowProps) => (
    <tr
        className={`border-b border-border-default last:border-b-0 w-full transition-colors odd:bg-bg-surface even:bg-black/5 dark:even:bg-black/15 hover:bg-black/10 ${className}`}
        {...props}
    >
        {children}
    </tr>
);

export default TableRow;