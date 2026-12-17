
type ProgressProps = {
    value: number;
    className?: string;
};

export default function Progress({
                                     value,
                                     className = "",
                                 }: ProgressProps) {
    const progress = Math.min(100, Math.max(0, value));

    return (
        <div
            className={`h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700 ${className}`}
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
        >
            <div
                className="h-full rounded-full bg-primary transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}
