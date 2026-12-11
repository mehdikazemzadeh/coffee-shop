"use client";

import Link from "next/link";
import Input from "@/components/ui/Input";
import { UserRound, Phone, Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import GoogleButton from "@/features/product/components/GoogleButton";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { registerSchema } from "@/features/auth/register/schemas/register.schema";
import { toast } from "sonner";
import { authClient } from "@/lib/auth/auth-client";
import BouncingDots from "@/components/ui/loading/BouncingDots";

type RegisterErrors = {
    name?: string;
    phone?: string;
    email?: string;
    password?: string;
};


const RegisterForm = () => {
    const [errors, setErrors] = useState<RegisterErrors>({});


    const router = useRouter();

    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const formValues = {
            name: String(formData.get("name") || ""),
            phone: String(formData.get("phone") || ""),
            email: String(formData.get("email") || "").toLowerCase(),
            password: String(formData.get("password") || ""),
        };


        const validation = registerSchema.safeParse(formValues);

        if (!validation.success) {

            const fieldErrors = validation.error.flatten().fieldErrors;


            setErrors({
                name: fieldErrors.name?.[0],
                phone: fieldErrors.phone?.[0],
                email: fieldErrors.email?.[0],
                password: fieldErrors.password?.[0],
            });

            return;

        }


        setErrors({})

        setIsLoading(true);

        try {

            const { name, phone, email, password } = validation.data;

            const { error } = await authClient.signUp.email({
                name,
                phone,
                email,
                password,
            });

            if (error) {
                toast.error(error.message || "ثبت‌نام ناموفق بود");
                return;
            }

            toast.success("ثبت‌نام با موفقیت انجام شد");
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
                <h3 className="text-lg font-bold">ساخت حساب کاربری جدید</h3>

                <p className="text-foreground/80 text-center text-xs font-medium">
                    قبلا ثبت نام کرده اید؟{" "}
                    <Link className="text-primary" href="/login">
                        وارد شوید
                    </Link>
                </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full">
                <div className="flex w-full flex-col gap-x-5 gap-y-4">
                    <Input
                        name="name"
                        defaultValue=""
                        error={errors.name}
                        placeHolder="نام و نام خانوادگی"
                        fullWidth
                        icon={<UserRound size={18} />}
                    />

                    <Input
                        name="phone"
                        defaultValue=""
                        error={errors.phone}
                        type="tel"
                        placeHolder="شماره موبایل"
                        fullWidth
                        icon={<Phone size={18} />}
                    />

                    <Input
                        name="email"
                        defaultValue=""
                        error={errors.email}
                        type="email"
                        placeHolder="آدرس ایمیل"
                        fullWidth
                        icon={<Mail size={18} />}
                    />

                    <Input
                        name="password"
                        defaultValue=""
                        error={errors.password}
                        type="password"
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
                        {isLoading ? <BouncingDots /> : "تایید و عضویت"}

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
