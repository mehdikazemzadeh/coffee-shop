interface BouncingDotsProps {
    size?: number;
    count?: number;
    duration?: number;
    className?: string;
}

const BouncingDots = ({
    size = 8,
    count = 3,
    duration = 1.4,
    className = "",
}: BouncingDotsProps) => {
    return (
        <div
            role="status"
            aria-label="Loading"
            className={`flex items-center justify-center ${className}`}
            style={{
                gap: `${size * 0.6}px`,
                color: "currentColor",
            }}
        >
            {Array.from({ length: count }).map((_, index) => (
                <span
                    key={index}
                    className="animate-bouncing-dot rounded-full bg-current"
                    style={{
                        width: size,
                        height: size,
                        animationDelay: `${index * 0.16}s`,
                        animationDuration: `${duration}s`,
                    }}
                />
            ))}
        </div>
    );
};

export default BouncingDots;
