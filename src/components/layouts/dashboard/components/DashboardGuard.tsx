import {  requireGuest } from "@/lib/auth/auth-guard";
import React from "react";

type Props = {
    children: React.ReactNode;
};

const DashboardGuard = async ({ children }: Props) => {
    await requireGuest();

    return <>{children}</>;
};

export default DashboardGuard;