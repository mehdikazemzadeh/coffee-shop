"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

type Attribute = {
    id: string;
    name: string;
    value: string;
};

const ProductAttributes = () => {
    const [attributes, setAttributes] = useState<Attribute[]>([]);

    const addAttribute = () => {
        setAttributes((prev) => [...prev, {
            id: crypto.randomUUID(),
            name: "",
            value: "",
        }])
    }

    const updateAttribute = (id: string, field: "name" | "value", value: string) => {

        setAttributes((prev) => prev.map((item) => item.id === id ? { ...item, [field]: value } : item));

    }

    const removeAttribute = (id: string) => {
        setAttributes((prev) => prev.filter((item) => item.id !== id))
    }





    return (
        <div className="flex md:col-span-2 flex-col gap-4 sticky border border-border-strong p-4 h-fit rounded-xl top-3">
                <h3 className="font-bold">ویژگی های محصول</h3>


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
                        className="text-foreground/50 hover:text-red-500 transition-colors mt-6"
                    >
                        <Trash2 size={20} />
                    </button>

                </div>
            ))}

            <Button
                type="button"
                onClick={addAttribute}
                className="flex items-center justify-center gap-2 "
            >
                <Plus size={18} />
                افزودن ویژگی جدید
            </Button>

        </div>
    );
};

export default ProductAttributes;