
import { ReactNode } from "react";

type ColorVariant = "violet" | "emerald" | "blue" | "red";

type UsersSelectableCardProps = {
    name: string;
    id: string;
    value: string;
    title: string;
    description: string;
    icon: ReactNode;
    defaultChecked?: boolean;
    color?: ColorVariant;
};

const colorVariants = {
    violet: {
        selectedBg: "peer-checked:bg-violet-500/10",
        selectedBorder: "peer-checked:border-violet-500",
        circle: "peer-checked:[&_.radio-circle]:border-violet-500",
        dot: "peer-checked:[&_.radio-dot]:bg-violet-500 peer-checked:[&_.radio-dot]:scale-100",
        icon: "bg-violet-500/15 text-violet-400",
    },
    emerald: {
        selectedBg: "peer-checked:bg-emerald-500/10",
        selectedBorder: "peer-checked:border-emerald-500",
        circle: "peer-checked:[&_.radio-circle]:border-emerald-500",
        dot: "peer-checked:[&_.radio-dot]:bg-emerald-500 peer-checked:[&_.radio-dot]:scale-100",
        icon: "bg-emerald-500/15 text-emerald-400",
    },
    blue: {
        selectedBg: "peer-checked:bg-blue-500/10",
        selectedBorder: "peer-checked:border-blue-500",
        circle: "peer-checked:[&_.radio-circle]:border-blue-500",
        dot: "peer-checked:[&_.radio-dot]:bg-blue-500 peer-checked:[&_.radio-dot]:scale-100",
        icon: "bg-blue-500/15 text-blue-400",
    },
    red: {
        selectedBg: "peer-checked:bg-red-500/10",
        selectedBorder: "peer-checked:border-red-500",
        circle: "peer-checked:[&_.radio-circle]:border-red-500",
        dot: "peer-checked:[&_.radio-dot]:bg-red-500 peer-checked:[&_.radio-dot]:scale-100",
        icon: "bg-red-500/15 text-red-400",
    },
};

const UsersSelectableCard = ({
                                 name,
                                 id,
                                 value,
                                 title,
                                 description,
                                 icon,
                                 defaultChecked = false,
                                 color = "violet",
                             }: UsersSelectableCardProps) => {
    const styles = colorVariants[color];

    return (
        <label htmlFor={id} className="block cursor-pointer">
            <input
                type="radio"
                name={name}
                id={id}
                value={value}
                defaultChecked={defaultChecked}
                className="sr-only peer"
            />

            <div
                className={`
                    rounded-xl border border-border-default p-3
                    flex-between transition-colors
                    ${styles.selectedBg}
                    ${styles.selectedBorder}
                    ${styles.circle}
                    ${styles.dot}
                `}
            >
                <div className="flex items-center gap-x-2">
                    <div className={`rounded-lg p-3 ${styles.icon}`}>
                        {icon}
                    </div>

                    <div className="flex flex-col gap-y-1">
                        <span className="font-bold">
                            {title}
                        </span>

                        <p className="text-sm">
                            {description}
                        </p>
                    </div>
                </div>

                <div className="radio-circle hidden md:block md:p-1.5 border rounded-full border-border-strong flex-center transition-colors">
                    <div className="radio-dot md:p-1.5 rounded-full scale-0 transition-transform" />
                </div>
            </div>
        </label>
    );
};

export default UsersSelectableCard;
