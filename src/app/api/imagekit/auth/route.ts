import { getUploadAuthParams } from "@imagekit/next/server";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/auth-guard";


export async function GET() {
    try {
        await requireAdmin();
    } catch {
        return NextResponse.json(
            { message: "Unauthorized" },
            { status: 401 }
        );
    }

    const publicKey = process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY;
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;

    if (!publicKey || !privateKey) {
        return NextResponse.json(
            { message: "ImageKit is not configured" },
            { status: 500 }
        );
    }

    const { token, expire, signature } = getUploadAuthParams({
        publicKey,
        privateKey,
    });

    return NextResponse.json(
        {
            token,
            expire,
            signature,
            publicKey,
        },
        {
            headers: {
                "Cache-Control": "no-store",
            },
        }
    );
}