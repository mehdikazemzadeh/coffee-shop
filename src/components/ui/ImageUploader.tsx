"use client";

import { useRef, useState } from "react";
import type { ChangeEvent } from "react";

import { Image } from "@imagekit/next";

import type { ImageAsset } from "@/types/image";
import { uploadImage } from "@/lib/imageKit/upload-image";
import Progress from "@/components/ui/Progress";

type ImageUploaderProps = {
    value: ImageAsset[];
    onChange: (images: ImageAsset[]) => void;
    folder?: string;
    maxFiles?: number;
    disabled?: boolean;
};

export default function ImageUploader({
                                          value,
                                          onChange,
                                          folder = "/uploads",
                                          maxFiles = 5,
                                          disabled = false,
                                      }: ImageUploaderProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    const [isUploading, setIsUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState<string | null>(null);

    async function handleUpload(
        event: ChangeEvent<HTMLInputElement>
    ) {
        const files = Array.from(event.target.files ?? []);

        // Allow selecting the same file again
        event.target.value = "";

        if (files.length === 0) return;

        if (value.length + files.length > maxFiles) {
            setError(`حداکثر ${maxFiles} تصویر مجاز است.`);
            return;
        }

        setIsUploading(true);
        setError(null);

        let nextImages = [...value];

        try {
            for (const file of files) {
                const image = await uploadImage(file, {
                    folder,
                    onProgress: setProgress,
                });

                nextImages = [...nextImages, image];

                onChange(nextImages);
            }
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "آپلود تصویر ناموفق بود."
            );
        } finally {
            setIsUploading(false);
            setProgress(0);
        }
    }

    function handleRemove(index: number) {
        const nextImages = value.filter(
            (_, imageIndex) => imageIndex !== index
        );

        onChange(nextImages);
    }

    return (
        <div className="space-y-4" dir="rtl">

            {/* File Input */}
            <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                hidden
                disabled={disabled || isUploading}
                onChange={handleUpload}
            />

            {/* Upload Button */}
            <button
                type="button"
                disabled={disabled || isUploading || value.length >= maxFiles}
                onClick={() => inputRef.current?.click()}
                className="rounded-xl border border-dashed border-border-strong p-8 hover:bg-primary/10 hover:border-primary hover:text-primary transition-colors w-full disabled:opacity-50"
            >
                {isUploading
                    ? "در حال آپلود..."
                    : "انتخاب تصاویر"}
            </button>

            {/* Progress */}
            {isUploading && (
                <div className="space-y-2">
                    <Progress value={progress} />

                    <p className="text-sm text-muted-foreground">
                        {progress}%
                    </p>
                </div>
            )}

            {/* Error */}
            {error && (
                <p className="text-sm text-red-500">
                    {error}
                </p>
            )}

            {/* Image Preview */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {value.map((image, index) => (
                    <div
                        key={image.fileId}
                        className="relative overflow-hidden rounded-xl border border-border-strong"
                    >
                        <Image
                            urlEndpoint={process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!}
                            src={image.url}
                            alt={image.name}
                            width={160}
                            height={160}
                            className="h-full w-full object-cover"
                        />

                        <button
                            type="button"
                            disabled={disabled || isUploading}
                            onClick={() => handleRemove(index)}
                            className="absolute top-2 left-2 rounded-lg bg-red-500 text-white px-2 py-1 text-xs"
                        >
                            حذف
                        </button>
                    </div>
                ))}
            </div>

        </div>
    );
}