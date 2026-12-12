import React from "react";
import { requireAdmin } from "@/lib/auth/auth-guard";

type Props = {
    children: React.ReactNode;
};

const DashboardGuardAdmin = async ({ children }: Props) => {
    await requireAdmin();

    return <>{children}</>;
};

export default DashboardGuardAdmin;
