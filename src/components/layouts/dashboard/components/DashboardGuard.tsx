import { requireUser } from "@/lib/auth/auth-guard";
import React from "react";

type Props = {
    children: React.ReactNode;
};

const DashboardGuard = async ({ children }: Props) => {
    await requireUser();

    return <>{children}</>;
};

export default DashboardGuard;
