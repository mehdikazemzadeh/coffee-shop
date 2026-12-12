import React from "react";
import { requireSeller } from "@/lib/auth/auth-guard";

type Props = {
    children: React.ReactNode;
};

const DashboardGuardSeller = async ({ children }: Props) => {
    await requireSeller();

    return <>{children}</>;
};

export default DashboardGuardSeller;
