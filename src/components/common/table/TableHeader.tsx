import React from "react";

type TableHeaderProps = React.ComponentProps<"thead">;

const TableHeader = ({ className = "", children, ...props }: TableHeaderProps) => {
    return (
        <thead className={`bg-bg-surface border-b border-border-default  ${className}`} {...props}>

        {children}

        </thead>
    );
};

export default TableHeader;