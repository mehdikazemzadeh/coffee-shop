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
                    ساخت حساب کاربری جدید
                </h3>

                <p className="text-xs font-medium text-foreground/80 text-center">

                    قبلا ثبت نام کرده اید؟

                    {" "}
                    <Link className="text-primary" href="/login">
                        وارد شوید
                    </Link>
                </p>
            </div>

            <form action="" className="w-full">
                <div className="flex flex-col w-full gap-x-5 gap-y-2 ">
                    <Input
                        name="name"
                        onChange={(value) => handleChange("name", value)}
                        value={""}
                        // error={state.errors?.name?.[0]}
                        placeHolder="نام و نام خانوادگی"
                        fullWidth

                        icon={<UserRound size={18} />}


                    />

                    <Input
                        name="phone"
                        onChange={(value) => handleChange("phone", value)}
                        value={""}
                        // error={state.errors?.phone?.[0]}
                        type="tel"
                        placeHolder="شماره موبایل"
                        fullWidth
                        icon={<Phone size={18} />}

                    />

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
                        تایید و عضویت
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