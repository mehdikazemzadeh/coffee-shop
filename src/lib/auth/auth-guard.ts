import { getCurrentSession } from "@/lib/auth/auth-session";
import { redirect } from "next/navigation";

export const requireUser = async () => {
    const session = await getCurrentSession();

    if (!session) {
        redirect("/login");
    }
    return session;
};
export const requireGuest = async () => {
    const session = await getCurrentSession();

    if (session) {
        redirect("/");
    }

    return session;
};

export const requireAdmin = async () => {
    const session = await requireUser();

    if (session.user.role !== "admin") {
        redirect("/forbidden");
    }
    return session;
};

export const requireSeller = async () => {
    const session = await requireUser();

    if (session.user.role !== "seller") {
        redirect("/forbidden");
    }

    return session;
};
