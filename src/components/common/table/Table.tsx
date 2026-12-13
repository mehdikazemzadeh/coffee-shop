import React from "react";

type TableProps = React.ComponentProps<"table">;

const Table = ({ children, className = "", ...props }: TableProps) => {
    return (
        <div className="w-full overflow-x-auto custom-scroll">
            <table
                className={`min-w-[700px] w-full table-auto border-collapse text-sm ${className}`}
                {...props}
            >
                {children}
            </table>
        </div>
    );
};

export default Table;