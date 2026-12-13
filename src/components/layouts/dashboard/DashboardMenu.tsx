"use client";

import { ReactNode, useState } from "react";

type Props = {
    children: ReactNode;
};

const DashboardMenu = ({ children }: Props) => {
    const [isOpen, setIsOpen] = useState(false);

    const value = {
        isOpen,
        toggleMenu: () => setIsOpen((prev) => !prev),
        closeMenu: () => setIsOpen(false),
    };

    return (
        children
    );
};

export default DashboardMenu;