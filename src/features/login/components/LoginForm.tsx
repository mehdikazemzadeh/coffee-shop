"use client";

import Link from "next/link";
import Input from "@/components/ui/Input";
import { UserRound, Phone, Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import BouncingDots from "@/components/ui/loading/BouncingDots";
import GoogleButton from "@/features/product/components/GoogleButton";

const RegisterForm = () => {

    const handleChange = () => {

    };

    return (
        <div className="flex flex-col items-center gap-y-4">
            <div className="space-y-4 mb-4">
                <h3 className="text-lg font-bold">
                    ورود به حساب کاربری
                </h3>

                <p className="text-xs font-medium text-foreground/80 text-center">

                    هنوز ثبت نام نکرده اید؟

                    {" "}
                    <Link className="text-primary" href="/register">
                        ثبت نام
                    </Link>
                </p>
            </div>

            <form action="" className="w-full">
                <div className="flex flex-col w-full gap-x-5 gap-y-2">

                    <Input
                        name="email"
                        onChange={(value) => handleChange("email", value)}
                        value={""}
                        // error={state.errors?.email?.[0]}
                        type="email"
                        placeHolder="آدرس ایمیل"
                        fullWidth
                        icon={<Mail size={18} />}

                    />

                    <Input
                        name="password"
                        onChange={(value) => handleChange("subject", value)}
                        value={""}
                        type="password"
                        // error={state.errors?.subject?.[0]}
                        placeHolder="رمز عبور"
                        fullWidth
                    />


                </div>
                <div className="mt-6 sm:mt-8">
                    <Button disabled={false} variant="secondary" type="submit" size="lg" fullWidth>
                        {/*{isPending ? <BouncingDots /> : "ارسال پیام"}*/}
                        ادامه و ورود به حساب
                    </Button>
                </div>
            </form>

            <div className="flex items-center gap-3 w-full">
                <span className="h-px flex-1 bg-border-strong" />
                <span className="text-xs text-foreground/50">یا</span>
                <span className="h-px flex-1 bg-border-strong" />
            </div>


            <GoogleButton/>

        </div>
    );
};

export default RegisterForm;