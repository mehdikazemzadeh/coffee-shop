import React from "react";

type TableFooterProps = React.ComponentProps<"tfoot">;

const TableFooter = ({ className = "", children, ...props }: TableFooterProps) => (
    <tfoot
        className={`border-t border-border-default font-medium ${className}`}
        {...props}
    >
    {children}
    </tfoot>
);

export default TableFooter;