import type { LucideIcon } from "lucide-react";

type ProductHeroBoxProps = {
    title: string;
    value: string | number;
    icon: LucideIcon;
};

const DashboardHeroBox = ({
                            title,
                            value,
                            icon: Icon,
                        }: ProductHeroBoxProps) => {
    return (
        <div className="flex-between select-none rounded-xl border border-border-default bg-border-subtle/50 p-5">
            <div className="space-y-3.5">
                <h3 className="text-sm text-muted-foreground">
                    {title}
                </h3>

                <p className="text-2xl font-bold">
                    {value}
                </p>

            </div>

            <div className="rounded-lg bg-background/70 p-3">
                <Icon size={28} />
            </div>
        </div>
    );
};

export default DashboardHeroBox;