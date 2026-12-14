import React from "react";

type TableProps = React.ComponentProps<"table">;

const Table = ({ children, className = "", ...props }: TableProps) => {
    return (
        <div className="custom-scroll w-full overflow-x-auto">
            <table
                className={`w-full min-w-[700px] table-auto border-collapse text-sm ${className}`}
                {...props}
            >
                {children}
            </table>
        </div>
    );
};

export default Table;
