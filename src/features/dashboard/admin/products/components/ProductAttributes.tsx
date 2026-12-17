"use client";

import { Plus, Trash2 } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { ProductFormValues } from "@/features/dashboard/admin/products/schema/product.schema";

type Attribute = ProductFormValues["attributes"][number] & {
    id: string;
};

type Props = {
    attributes: Attribute[];
    onChange: (attributes: ProductFormValues["attributes"]) => void;
};

const ProductAttributes = ({ attributes, onChange }: Props) => {
    const addAttribute = () => {
        onChange([
            ...attributes,
            { id: crypto.randomUUID(), name: "", value: "" },
        ]);
    };

    const updateAttribute = (
        id: string,
        field: "name" | "value",
        value: string,
    ) => {
        onChange(
            attributes.map((item) =>
                item.id === id ? { ...item, [field]: value } : item,
            ),
        );
    };

    const removeAttribute = (id: string) => {
        onChange(attributes.filter((item) => item.id !== id));
    };

    return (
        <div className="border-border-strong sticky top-3 flex h-fit flex-col gap-4 rounded-xl border p-4 md:col-span-2">
            <h3 className="font-bold">ویژگی‌های محصول</h3>

            {attributes.map((attribute, index) => (
                <div key={attribute.id} className="flex items-center gap-3">
                    <Input
                        name={`attributes[${index}][name]`}
                        label="عنوان ویژگی"
                        placeHolder="مثال: وزن"
                        value={attribute.name}
                        onChange={(value) =>
                            updateAttribute(attribute.id, "name", value)
                        }
                    />

                    <Input
                        name={`attributes[${index}][value]`}
                        label="مقدار ویژگی"
                        placeHolder="مثال: ۲۵۰ گرم"
                        value={attribute.value}
                        onChange={(value) =>
                            updateAttribute(attribute.id, "value", value)
                        }
                    />

                    <button
                        type="button"
                        onClick={() => removeAttribute(attribute.id)}
                        className="text-foreground/50 mt-6 transition-colors hover:text-red-500"
                    >
                        <Trash2 size={20} />
                    </button>
                </div>
            ))}

            <Button
                type="button"
                onClick={addAttribute}
                className="flex items-center justify-center gap-2"
            >
                <Plus size={18} />
                افزودن ویژگی جدید
            </Button>
        </div>
    );
};

export default ProductAttributes;
