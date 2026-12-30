"use client";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useActionState, useEffect, useRef, useState } from "react";
import { submitContactUs } from "@/features/contact/actions/contact";
import BouncingDots from "@/components/ui/loading/BouncingDots";
import { toast } from "sonner";

const initialState = {
    success: false,
    errors: {},
    message: "",
    values: {
        name: "",
        phone: "",
        email: "",
        subject: "",
        content: "",
    },
};

const ContactForm = () => {
    const [state, formAction, isPending] = useActionState(
        submitContactUs,
        initialState,
    );

    const [values, setValues] = useState(initialState.values);
    const handledStateRef = useRef(state);
    useEffect(() => {
        if (!state.values) return;

        setValues({
            name: state.values.name ?? "",
            phone: state.values.phone ?? "",
            email: state.values.email ?? "",
            subject: state.values.subject ?? "",
            content: state.values.content ?? "",
        });
    }, [state.values]);

    useEffect(() => {
        if (handledStateRef.current === state) return;

        handledStateRef.current = state;

        if (!state.message) return;

        if (state.success) {
            toast.success(state.message);
        } else {
            toast.error(state.message);
        }
    }, [state]);

    const handleChange = (name: keyof typeof values, value: string) => {
        setValues((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    return (
        <form
            action={formAction}
            className="shadow-normal bg-ui-surface border-border-default w-full min-w-0 rounded-2xl border px-4 py-6 sm:p-6 lg:p-8"
        >
            <div className="grid min-w-0 grid-cols-1 gap-x-3 xl:gap-x-5 gap-y-5 md:grid-cols-2 md:gap-y-6">
                <Input
                    label="نام و نام خانوادگی"
                    name="name"
                    onChange={(value) => handleChange("name", value)}
                    value={values?.name ?? ""}
                    error={state.errors?.name?.[0]}
                    placeHolder="مثال: مهدی کاظمی"
                />

                <Input
                    label="شماره تماس"
                    name="phone"
                    onChange={(value) => handleChange("phone", value)}
                    value={values?.phone ?? ""}
                    error={state.errors?.phone?.[0]}
                    type="tel"
                    placeHolder="مثال: 09123456789"
                />

                <Input
                    label="آدرس ایمیل"
                    name="email"
                    onChange={(value) => handleChange("email", value)}
                    value={values?.email ?? ""}
                    error={state.errors?.email?.[0]}
                    type="email"
                    placeHolder="example@gmail.com"
                />

                <Input
                    label="موضوع پیام"
                    name="subject"
                    onChange={(value) => handleChange("subject", value)}
                    value={values?.subject ?? ""}
                    error={state.errors?.subject?.[0]}
                    placeHolder="موضوع درخواست خود را بنویسید"
                />

                <div className="min-w-0 md:col-span-2">
                    <Input
                        label="متن پیام"
                        name="content"
                        onChange={(value) => handleChange("content", value)}
                        value={values?.content ?? ""}
                        error={state.errors?.content?.[0]}
                        placeHolder="پیام خود را اینجا بنویسید..."
                        textarea
                        fullWidth
                    />
                </div>
            </div>

            <div className="mt-6 sm:mt-8">
                <Button disabled={isPending} type="submit" size="lg" fullWidth>
                    {isPending ? <BouncingDots /> : "ارسال پیام"}
                </Button>
            </div>
        </form>
    );
};

export default ContactForm;
