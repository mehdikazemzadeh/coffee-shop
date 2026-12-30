import { LoaderCircle } from "lucide-react";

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
            <LoaderCircle
                className={`${sizes[size]} animate-spin rounded-full`}
            />
            <span className="sr-only">در حال بارگذاری...</span>
        </div>
    );
};

export default SpinnerLoading;
