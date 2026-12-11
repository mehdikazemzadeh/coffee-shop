import "server-only";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";

export const getCurrentSession = async () => {
    return await auth.api.getSession({
        headers: await headers(),
    });
};
