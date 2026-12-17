import { upload } from "@imagekit/next";

import type { ImageAsset } from "@/types/image";

type UploadImageOptions = {
    folder: string;
    onProgress?: (progress: number) => void;
    abortSignal?: AbortSignal;
};

type UploadAuth = {
    token: string;
    expire: number;
    signature: string;
    publicKey: string;
};

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
];

export async function uploadImage(
    file: File,
    options: UploadImageOptions
): Promise<ImageAsset> {
    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
        throw new Error("فرمت تصویر مجاز نیست.");
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
        throw new Error("حجم تصویر نباید بیشتر از ۵ مگابایت باشد.");
    }

    // Get authentication parameters
    const response = await fetch("/api/imagekit/auth", {
        method: "GET",
        cache: "no-store",
    });


    const auth = (await response.json()) as UploadAuth;

    // Upload file
    const result = await upload({
        ...auth,

        file,
        fileName: file.name,

        folder: options.folder,
        useUniqueFileName: true,
        isPrivateFile: false,

        abortSignal: options.abortSignal,

        onProgress: (event) => {
            if (event.total > 0) {
                const progress = Math.round(
                    (event.loaded / event.total) * 100
                );

                options.onProgress?.(progress);
            }
        },
    });

    // Return normalized image data
    return {
        fileId: result.fileId ?? "",
        url: result.url ?? "",
        name: result.name ?? "",
        width: result.width ?? 0,
        height: result.height ?? 0,
    };
}