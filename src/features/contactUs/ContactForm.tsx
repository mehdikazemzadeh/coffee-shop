"use client";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

const ContactForm = () => {
    return (
        <div className="shadow-normal bg-ui-surface min-w-0 w-full rounded-2xl border border-border-default p-4 sm:p-6 lg:p-8">
            <div className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2 md:gap-y-6">
                <Input
                    label="نام و نام خانوادگی"
                    name="name"
                    value=""
                    placeHolder="مثال: مهدی کاظمی"
                />

                <Input
                    label="شماره تماس"
                    name="phone"
                    value=""
                    type="tel"
                    placeHolder="مثال: 09123456789"
                />

                <Input
                    label="آدرس ایمیل"
                    name="email"
                    value=""
                    type="email"
                    placeHolder="example@gmail.com"
                />

                <Input
                    label="موضوع پیام"
                    name="subject"
                    value=""
                    placeHolder="موضوع درخواست خود را بنویسید"
                />

                <div className="min-w-0 md:col-span-2">
                    <Input
                        label="متن پیام"
                        name="content"
                        value=""
                        placeHolder="پیام خود را اینجا بنویسید..."
                        textarea
                        fullWidth
                    />
                </div>
            </div>

            <div className="mt-6 sm:mt-8">
                <Button  type="button" size="lg" fullWidth>
                    ارسال پیام
                </Button>
            </div>
        </div>
    );
};

export default ContactForm;