"use client"

import Button from "@/components/ui/Button";
import { Check } from "lucide-react";
import { useActionState, useEffect } from "react";
import { markContactAsRead } from "@/features/contact/actions/contact";
import SpinnerLoading from "@/components/ui/loading/SpinnerLoading";
import { toast } from "sonner";

type MarkContactAsReadFormProps = {
    contactId: string;
}

const initialState = {
    success: false,
    message: "",
    errors: {},
    values: null,
}

const MarkContactAsReadForm = ({contactId}: MarkContactAsReadFormProps) => {

    const [state, formAction, isPending] = useActionState(markContactAsRead, initialState);

    useEffect(() => {
        if (!state.message) return;

        if (state.success) {
            toast.success(state.message);
        } else {
            toast.error(state.message);
        }
    }, [state]);

    return (
        <form action={formAction}>
            <input type="hidden" name="id" value={contactId}/>
            <Button type="submit" className=" flex items-center gap-x-2">

                {
                    isPending ? <SpinnerLoading size={6}/> : (
                        <>
                            <Check size={18} />
                            <span className="text-sm">علامت زدن به عنوان خوانده شده</span>
                        </>
                    )
                }

            </Button>
        </form>
    );
};

export default MarkContactAsReadForm;