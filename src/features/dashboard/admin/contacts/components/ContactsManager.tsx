"use client";

import { ContactsType } from "@/features/dashboard/admin/contacts/types/contacts.type";
import { useState } from "react";
import DashboardHeaderSection from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderSection";
import { Check, Clock, FileText, Mail, MessageSquareText, Phone, ShieldCheck, Trash, User2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { time } from "motion";
import DeleteContactButton from "@/features/dashboard/admin/contacts/components/DeleteContactForm";
import MarkContactAsReadForm from "@/features/dashboard/admin/contacts/components/MarkContactAsReadForm";
import ContactsFilter from "@/features/dashboard/admin/contacts/components/ContactsFilter";
import SpinnerLoading from "@/components/ui/loading/SpinnerLoading";
import Dialog from "@/components/ui/Dialog";
import DashboardHeaderAction from "@/components/dashboard/common/DashboardHeaderSection/DashboardHeaderAction";
import ChangeUserRoleForm from "@/features/dashboard/admin/users/components/ChangeUserRoleForm";
import contact from "@/models/Contact";
import AutoRefresh from "@/components/ui/AutoRefresh";

type ContactsManagerProps = {
    contacts: ContactsType,
}

const ContactsManager = ({ contacts }: ContactsManagerProps) => {

    const [selectedContactId, setSelectedContactId] = useState<string | null>(null);
    const selectedContact = contacts.find((contact) => contact.id === selectedContactId);

    const getInitials = (name: string) => {
        return name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((word) => word[0])
            .join(" ");
    };

    return (
        <div className="flex flex-col md:flex-row gap-x-4 text-foreground mt-2">
            <AutoRefresh/>
            <div className="bg-bg-surface border-border-strong shadow-normal mt-6 w-full rounded-2xl p-4 md:border">

                {
                    selectedContact ? (
                        <>
                            <div className="flex-between mb-4 pb-4 border-b border-b-border-default">
                                <div className="flex items-center gap-x-2">
                                    <div
                                        className="size-12 rounded-full bg-violet-500 text-white flex-center font-medium select-none">
                                        {getInitials(selectedContact.name)}
                                    </div>
                                    <div className="flex flex-col gap-y-1">
                                        <span
                                            className="font-medium text-sm tracking-wide line-clamp-1">{selectedContact.name}</span>
                                        <span className="text-sm">2 ساعت پیش</span>
                                    </div>
                                </div>
                                <time className="text-sm font-medium px-2 select-none">
                                    {new Date(selectedContact.createdAt).toLocaleDateString("fa-IR", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                    {" - "}
                                    ساعت
                                    {" "}
                                    {new Date(selectedContact.createdAt).toLocaleTimeString("fa-IR", {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </time>
                            </div>
                            <div className="flex flex-col gap-y-3 text-sm pb-5 mb-5 border-b border-b-border-default">
                                <div
                                    className="flex items-center gap-x-2 bg-border-subtle p-3 rounded-lg border border-border-default">
                                    <div className="flex items-center text-foreground/90 gap-x-2 leading-1 select-none">
                                        <User2 size={20} />
                                        <span>نام و نام خانوادگی:</span>
                                    </div>
                                    <span className="font-medium">{selectedContact.name}</span>
                                </div>

                                <div
                                    className="flex items-center gap-x-2 bg-border-subtle p-3 rounded-lg border border-border-default">
                                    <div className="flex items-center text-foreground/90 gap-x-2 leading-1 select-none">
                                        <Phone size={20} />
                                        <span>شماره تماس:</span>
                                    </div>
                                    <span className="font-medium">{selectedContact.phone}</span>
                                </div>

                                <div
                                    className="flex items-center gap-x-2 bg-border-subtle p-3 rounded-lg border border-border-default">
                                    <div className="flex items-center text-foreground/90 gap-x-2 leading-1 select-none">
                                        <Mail size={20} />
                                        <span>آدرس ایمیل:</span>
                                    </div>
                                    <span className="font-medium">{selectedContact.email}</span>
                                </div>

                                <div
                                    className="flex items-center gap-x-2 bg-border-subtle p-3 rounded-lg border border-border-default">
                                    <div className="flex items-center text-foreground/90 gap-x-2 leading-1 select-none">
                                        <MessageSquareText size={20} />
                                        <span>موضوع پیام:</span>
                                    </div>
                                    <span className="font-medium">{selectedContact.subject}</span>
                                </div>

                                <div
                                    className="flex flex-col gap-x-2 gap-y-2.5 bg-border-subtle p-3 rounded-lg border border-border-default">
                                    <div className="flex items-center text-foreground/90 gap-x-2 leading-1 select-none">
                                        <FileText size={20} />
                                        <span>متن پیام:</span>
                                    </div>
                                    <span className="font-medium leading-6">
                                        {selectedContact.content}
                                    </span>
                                </div>

                            </div>
                            <div className="flex flex-col gap-y-6">
                                <div className="flex items-center gap-x-2 text-foreground/80">
                                    <Clock size={18} />
                                    <span className="text-sm select-none">
                                        تاریخ ارسال:
                                        {" "}
                                        <time>
                                            {new Date(selectedContact.createdAt).toLocaleDateString("fa-IR", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            })}
                                            {" - "}
                                            ساعت
                                            {" "}
                                            {new Date(selectedContact.createdAt).toLocaleTimeString("fa-IR", {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            })}
                                </time>

                                    </span>
                                </div>

                                <div className="flex items-center justify-end gap-x-2.5">




                                    <DashboardHeaderAction
                                        buttonIcon={Trash}
                                        buttonClassName="bg-red-500 text-white hover:bg-red-500/80 py-3.5 font-medium"
                                        dialogTitle="حذف پیام"
                                        buttonTitle="حذف پیام"
                                    >
                                        {({ closeDialog }) => (
                                            <DeleteContactButton closeDialog={closeDialog} contactId={selectedContact.id} contactSubject={selectedContact.subject} />
                                        )}
                                    </DashboardHeaderAction>

                                    <MarkContactAsReadForm contactId={selectedContact.id} />

                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-center min-h-80 text-sm text-foreground/60 select-none">
                            برای مشاهده جزئیات، یک پیام را انتخاب کنید.
                        </div>
                    )
                }


            </div>

            <div
                className="bg-bg-surface border-border-strong shadow-normal mt-6 w-full rounded-2xl p-4 md:border space-y-4 h-fit">
                <DashboardHeaderSection className="pb-4 mb-4! border-b border-b-border-default"
                                        descClass="text-lg! block!" titleClass="text-lg!" title="تماس های دریافتی"
                                        desc="مدیریت پیام ها از فرم تماس سایت" />

                <ContactsFilter />

                {
                    contacts.length > 0 ? (

                            <div className="flex flex-col gap-y-2">

                                {
                                    contacts.map((contact) => {
                                        const isActive = selectedContactId === contact.id;
                                        return (
                                            <button key={contact.id} type="button"
                                                    onClick={() => setSelectedContactId(contact.id)}>
                                                <div
                                                    className={`flex-between rounded-xl px-2.5 py-4 border ${isActive ? "border-primary" : " border-border-default"}`}>
                                                    <div className="flex items-center gap-x-2">
                                                        <div
                                                            className="size-12 rounded-full bg-violet-500 text-white flex-center font-medium">
                                                            {getInitials(contact.name)}
                                                        </div>

                                                        <div className="flex flex-col items-start gap-y-1">
                                                            <span className="text-sm font-medium">{contact.name}</span>
                                                            <span
                                                                className="text-xs md:text-sm line-clamp-1 tracking-wide text-foreground/80">{contact.subject}</span>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className={`px-2 py-1 shrink-0 rounded-full  text-xs md:text-sm ${contact.isRead ? "bg-green-500/10 text-green-500" : "bg-slate-600/10 text-slate-500 dark:bg-slate-400/10 dark:text-slate-400"}`}>
                                                        {contact.isRead ? "خوانده شده" : "خوانده نشده"}
                                                    </div>

                                                    <div className="flex items-center gap-x-4">
                                                <span
                                                    className="text-[10px] font-medium md:text-sm shrink-0">2 ساعت پیش</span>
                                                        <span
                                                            className={`rounded-full size-2.5 md:size-3 shrink-0 ${contact.isRead ? "bg-green-500" : "bg-primary animate-pulse"}`}></span>
                                                    </div>
                                                </div>
                                            </button>
                                        );
                                    })
                                }

                            </div>
                    ) : (
                        <div
                            className="border border-border-default rounded-lg flex-center py-8 text-sm select-none">
                            هیچ پیامی وجود ندارد.
                        </div>
                    )
                }


            </div>

        </div>
    );
};

export default ContactsManager;