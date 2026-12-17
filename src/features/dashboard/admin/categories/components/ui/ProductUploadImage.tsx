"use client";

import { Upload, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const ProductUploadImage = () => {
    const [files, setFiles] = useState<File[]>([]);

    // ساخت آدرس موقت برای پیش‌نمایش تصاویر
    const previews = useMemo(
        () =>
            files.map((file) => ({
                file,
                url: URL.createObjectURL(file),
            })),
        [files],
    );

    // آزادسازی حافظه بعد از تغییر یا حذف تصاویر
    useEffect(() => {
        return () => {
            previews.forEach((preview) => {
                URL.revokeObjectURL(preview.url);
            });
        };
    }, [previews]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(e.target.files || []);

        const validFiles = selectedFiles.filter(
            (file) =>
                ["image/jpeg", "image/png", "image/webp"].includes(file.type) &&
                file.size <= 5 * 1024 * 1024,
        );

        setFiles((prev) => [...prev, ...validFiles].slice(0, 8));
    };

    const removeImage = (index: number) => {
        setFiles((prev) => prev.filter((_, i) => i !== index));
    };

    return (
        <div className="mt-8 flex flex-col gap-y-4">
            <label htmlFor="images">
                <input
                    type="file"
                    name="images"
                    id="images"
                    accept="image/*"
                    multiple
                    className="sr-only"
                    onChange={handleChange}
                />

                <div className="border-border-strong hover:border-primary hover:bg-primary/5 flex min-h-48 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-4 text-center transition-colors select-none">
                    <div className="bg-primary/10 flex-center text-primary size-12 rounded-full">
                        <Upload size={24} />
                    </div>

                    <div className="flex flex-col items-center gap-1.5">
                        <span className="text-sm font-medium">
                            برای آپلود تصاویر کلیک کنید
                        </span>

                        <span className="text-muted-foreground text-xs">
                            یا فایل‌ها را بکشید و اینجا رها کنید
                        </span>
                    </div>

                    <span className="text-muted-foreground text-xs">
                        فرمت‌های JPG و PNG و WEBP · حداکثر ۵ مگابایت برای هر
                        تصویر · حداکثر ۸ تصویر
                    </span>
                </div>
            </label>

            <div className="flex flex-wrap gap-3">
                {previews.length > 0 && (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {previews.map((preview, index) => (
                            <div
                                key={`${preview.file.name}-${index}`}
                                className="border-border-strong relative aspect-square overflow-hidden rounded-xl border"
                            >
                                <img
                                    src={preview.url}
                                    alt={`تصویر محصول ${index + 1}`}
                                    className="h-full w-full object-cover"
                                />

                                <button
                                    type="button"
                                    onClick={() => removeImage(index)}
                                    className="flex-center absolute top-2 right-2 size-7 rounded-full bg-black/60 text-white"
                                    aria-label="حذف تصویر"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductUploadImage;
