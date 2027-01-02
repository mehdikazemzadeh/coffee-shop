import "server-only";
import { connectToDb } from "@/lib/db/db";
import mongoose from "mongoose";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { admin as adminPlugin } from "better-auth/plugins";
import { ac, admin, user, seller } from "./permissions";

await connectToDb();

const db = mongoose.connection.db;

if (!db) {
    throw new Error(
        "MongoDB connection is not defined in environment variables",
    );
}

const mongoClient = mongoose.connection.getClient();

const database =
    process.env.MONGODB_REPLICA_SET === "true"
        ? mongodbAdapter(db, { client: mongoClient })
        : mongodbAdapter(db);

const BETTER_AUTH_URL = process.env.BETTER_AUTH_URL;

if (!BETTER_AUTH_URL) {
    throw new Error("BETTER_AUTH_URL is not defined");
}

const BETTER_AUTH_SECRET = process.env.BETTER_AUTH_SECRET;

if (!BETTER_AUTH_SECRET) {
    throw new Error("BETTER_AUTH_SECRET is not defined");
}

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;

if (!GOOGLE_CLIENT_ID) {
    throw new Error("CLIENT_ID is not defined");
}

export const auth = betterAuth({
    appName: process.env.APP_NAME,

    baseUrl: process.env.BETTER_AUTH_URL,
    secret: BETTER_AUTH_SECRET,

    // trustedOrigins: [BETTER_AUTH_URL],

    trustedOrigins: [
        "http://localhost:3000",
        "http://192.168.45.33:3000",
    ],
    database,

    emailAndPassword: {
        enabled: true,
        minPasswordLength: 8,
        maxPasswordLength: 128,
        autoSignIn: true,
    },

    user: {
        additionalFields: {
            phone: {
                type: "string",
                required: false,
                input: true,
            },
        },
    },

    plugins: [
        adminPlugin({
            ac,
            roles: {
                user,
                seller,
                admin,
            },
            defaultRole: "user",
            adminRoles: ["admin"],
        }),
    ],

    socialProviders: {
        google: {
            clientId: GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        },
    },

    account: {
        encryptOAuthTokens: true,
    },

});
