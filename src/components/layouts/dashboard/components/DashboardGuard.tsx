import { requireAdmin } from "@/lib/auth/auth-guard";

type Props = {
    children: React.ReactNode;
};

const DashboardGuard = async ({ children }: Props) => {
    await requireAdmin();

    return <>{children}</>;
};

export default DashboardGuard;