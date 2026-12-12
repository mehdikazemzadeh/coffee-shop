import React from "react";

type TableBodyProps = React.ComponentProps<"tbody">;

const TableBody = ({ className = "", children, ...props }: TableBodyProps) => {
    return (
        <tbody className={className} {...props}>
            {children}
        </tbody>
    );
};

export default TableBody;
