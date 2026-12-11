"use client";

import Link from "next/link";
import Input from "@/components/ui/Input";
import { UserRound, Phone, Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import BouncingDots from "@/components/ui/loading/BouncingDots";
import GoogleButton from "@/features/product/components/GoogleButton";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { registerSchema } from "@/features/auth/register/schemas/register.schema";
import { authClient } from "@/lib/auth/auth-client";
import { toast } from "sonner";
import { loginSchema } from "@/features/auth/login/schemas/login.schema";

type LoginErrors = {
    email?: string;
    password?: string;
};


const RegisterForm = () => {
    const [errors, setErrors] = useState<LoginErrors>({});


    const router = useRouter();

    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const formValues = {
            email: String(formData.get("email") || "").toLowerCase(),
            password: String(formData.get("password") || ""),
        };


        const validation = loginSchema.safeParse(formValues);

        if (!validation.success) {

            const fieldErrors = validation.error.flatten().fieldErrors;


            setErrors({
                email: fieldErrors.email?.[0],
                password: fieldErrors.password?.[0],
            });

            return;

        }


        setErrors({});

        setIsLoading(true);

        try {

            const { email, password } = validation.data;

            const { error } = await authClient.signIn.email({
                email,
                password,
            });

            if (error) {
                toast.error(error.message || "ورود ناموفق بود");
                return;
            }

            toast.success("ورود با موفقیت انجام شد");
            router.push("/");
            router.refresh();
        } catch (err) {
            toast.error("خطایی در ارتباط با سرور رخ داد");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center gap-y-4">
            <div className="mb-4 space-y-4">
                <h3 className="text-lg font-bold">ورود به حساب کاربری</h3>

                <p className="text-foreground/80 text-center text-xs font-medium">
                    هنوز ثبت نام نکرده اید؟{" "}
                    <Link className="text-primary" href="/register">
                        ثبت نام کنید
                    </Link>
                </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full">
                <div className="flex w-full flex-col gap-x-5 gap-y-2">
                    <Input
                        name="email"
                        type="email"
                        defaultValue=""
                        error={errors.email}
                        placeHolder="آدرس ایمیل"
                        fullWidth
                        icon={<Mail size={18} />}
                    />

                    <Input
                        name="password"
                        type="password"
                        defaultValue=""
                        error={errors.password}
                        placeHolder="رمز عبور"
                        fullWidth
                    />
                </div>
                <div className="mt-6 sm:mt-8">
                    <Button
                        disabled={isLoading}
                        variant="secondary"
                        type="submit"
                        size="lg"
                        fullWidth
                    >
                        {isLoading ? <BouncingDots /> : "ادامه و ورود به حساب"}

                    </Button>
                </div>
            </form>

            <div className="flex w-full items-center gap-3">
                <span className="bg-border-strong h-px flex-1" />
                <span className="text-foreground/50 text-xs">یا</span>
                <span className="bg-border-strong h-px flex-1" />
            </div>

            <GoogleButton />
        </div>
    );
};

export default RegisterForm;
