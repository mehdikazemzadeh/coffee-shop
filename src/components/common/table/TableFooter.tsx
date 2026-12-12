import React from "react";

type TableFooterProps = React.ComponentProps<"tfoot">;

const TableFooter = ({
    className = "",
    children,
    ...props
}: TableFooterProps) => (
    <tfoot
        className={`border-border-default border-t font-medium ${className}`}
        {...props}
    >
        {children}
    </tfoot>
);

export default TableFooter;
