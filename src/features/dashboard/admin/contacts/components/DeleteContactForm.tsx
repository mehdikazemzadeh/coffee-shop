"use client"

import Button from "@/components/ui/Button";
import { Trash } from "lucide-react";
import { useActionState, useEffect } from "react";
import { deleteContact } from "@/features/contact/actions/contact";
import SpinnerLoading from "@/components/ui/loading/SpinnerLoading";
import { toast } from "sonner";

type DeleteContactFormProps = {
    contactId: string;
}

const initialState = {
    success: false,
    message: "",
    errors: {},
    values: null,
}

const DeleteContactButton = ({contactId}: DeleteContactFormProps) => {

    const [state, formAction, isPending] = useActionState(deleteContact, initialState)



    useEffect(() => {
        if (!state.message) return;

        if (state.success) {
            toast.success(state.message)
        } else {
            toast.error(state.message)
        }

    }, [state])

    return (
        <form action={formAction}>

            <input type="hidden" name="id" value={contactId} />

            <Button type="submit" disabled={isPending} variant="danger" className="flex items-center gap-x-2">
                <Trash size={18} />
                <span className="text-sm">{isPending ? <SpinnerLoading size={6}/> : "حذف"}</span>
            </Button>
        </form>


    );
};

export default DeleteContactButton;