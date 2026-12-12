import React from "react";

type TableProps = React.ComponentProps<"table">;

const Table = ({ children = "", className, ...props }: TableProps) => {
    return (
        <table
            className={`w-full table-auto border-collapse text-sm ${className}`}
            {...props}
        >
            {children}
        </table>
    );
};

export default Table;
