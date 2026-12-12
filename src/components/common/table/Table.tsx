import React from "react";

type TableProps = React.ComponentProps<"table">;


const Table = ({ children = "", className, ...props }: TableProps) => {
    return (
        <table className={`border-collapse w-full text-sm table-auto ${className}`}
        {...props}
        >

            {children}

        </table>


    );
};

export default Table;
