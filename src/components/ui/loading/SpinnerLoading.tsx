interface SpinnerLoadingProps {
    size?: 6 | 8 | 10 | 12;
}

const SpinnerLoading = ({ size = 8 }: SpinnerLoadingProps) => {
    const sizes = {
        6: "size-6",
        8: "size-8",
        10: "size-10",
        12: "size-12",
    };

    return (
        <div
            role="status"
            aria-label="در حال بارگذاری"
            className="flex items-center justify-center"
        >
            <div
                className={`${sizes[size]} animate-spin rounded-full border-3 border-neutral-200 border-t-neutral-900`}
            />
            <span className="sr-only">در حال بارگذاری...</span>
        </div>
    );
};

export default SpinnerLoading;
