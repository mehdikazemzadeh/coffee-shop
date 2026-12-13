import React from "react";

type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

const Skeleton = ({ className = "", ...props }: SkeletonProps) => {
    return (
        <div
            aria-hidden="true"
            className={`bg-border-default/60 animate-pulse rounded-md ${className}`}
            {...props}
        />
    );
};

export default Skeleton;
