import React from "react";

type TableHeaderProps = React.ComponentProps<"thead">;

const TableHeader = ({
    className = "",
    children,
    ...props
}: TableHeaderProps) => {
    return (
        <thead
            className={`bg-bg-surface border-border-default border-b ${className}`}
            {...props}
        >
            {children}
        </thead>
    );
};

export default TableHeader;
