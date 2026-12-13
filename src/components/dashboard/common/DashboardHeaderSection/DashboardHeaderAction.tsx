"use client";

import DashboardHeaderSection, {
    SectionTitleProps,
} from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";
import DashboardDialog from "@/components/dashboard/common/DashboardDialog";
import { ReactNode, useState } from "react";
import { LucideIcon } from "lucide-react";

type DashboardHeaderActionProps = SectionTitleProps & {
    children: (props: {
        closeDialog: () => void;
    }) => ReactNode;
    dialogTitle?: string;
    showHeaderSection?: boolean;
    buttonClassName?: string;
    buttonIcon?: LucideIcon;
};

const DashboardHeaderAction = ({
                                   title,
                                   buttonTitle,
                                   showHeaderSection = false,
                                   desc,
                                   children,
                                   className,
                                   dialogTitle,
                                   buttonClassName,
                                   buttonIcon,
                               }: DashboardHeaderActionProps) => {
    const [isOpen, setIsOpen] = useState(false);

    const openDialog = () => setIsOpen(true);
    const closeDialog = () => setIsOpen(false);

    const Icon = buttonIcon;

    return (
        <>
            {showHeaderSection ? (
                <DashboardHeaderSection
                    onClick={openDialog}
                    buttonTitle={buttonTitle}
                    desc={desc}
                    title={title}
                />
            ) : (
                <button
                    type="button"
                    onClick={openDialog}
                    className={`inline-flex w-fit items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors active:scale-98 ${buttonClassName}`}
                >
                    {Icon && <Icon className="xs:size-4 size-2.5 md:size-4" />}

                    {buttonTitle}
                </button>
            )}

            <DashboardDialog
                dialogTitle={dialogTitle}
                closeDialog={closeDialog}
                isOpen={isOpen}
                className={className}
            >
                {({ closeDialog }) => children({ closeDialog })}
            </DashboardDialog>
        </>
    );
};

export default DashboardHeaderAction;
