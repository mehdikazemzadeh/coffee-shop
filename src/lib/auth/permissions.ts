
import { createAccessControl } from "better-auth/plugins/access";
import {
    defaultStatements,
    adminAc,
} from "better-auth/plugins/admin/access";

const statement = {
    ...defaultStatements,

    product: ["create", "read", "update", "delete"],
    order: ["create", "read", "update", "delete"],
    comment: ["create", "read", "update", "delete"],
    profile: ["read", "update"],
} as const;

export const ac = createAccessControl(statement);

// Customer
export const user = ac.newRole({
    product: ["read"],
    order: ["create", "read"],
    comment: ["create", "read", "update"],
    profile: ["read", "update"],
});

// Seller
export const seller = ac.newRole({
    product: ["create", "read", "update", "delete"],
    order: ["read", "update"],
    comment: ["read"],
    profile: ["read", "update"],
});

// Administrator
export const admin = ac.newRole({
    ...adminAc.statements,

    product: ["create", "read", "update", "delete"],
    order: ["create", "read", "update", "delete"],
    comment: ["create", "read", "update", "delete"],
    profile: ["read", "update"],
});
