"use client"

import DashboardHeaderSection, {
    SectionTitleProps,
} from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";
import DashboardDialog from "@/components/dashboard/common/DashboardDialog";
import { ReactNode, useState } from "react";

type DashboardHeaderActionProps = SectionTitleProps & {
    children: ReactNode,
    dialogTitle?: string,
}

const DashboardHeaderAction = ({ title,buttonTitle, desc, children, className, dialogTitle }: DashboardHeaderActionProps) => {


    const [isOpen, setIsOpen] = useState(false);

    const openDialog = () => setIsOpen(true);
    const closeDialog = () => setIsOpen(false);


    return (
        <>
            <DashboardHeaderSection onClick={openDialog} buttonTitle={buttonTitle} desc={desc} title={title}/>



            <DashboardDialog dialogTitle={dialogTitle} closeDialog={closeDialog} isOpen={isOpen} className={className}>

                {children}

            </DashboardDialog>


        </>
    );
};

export default DashboardHeaderAction;