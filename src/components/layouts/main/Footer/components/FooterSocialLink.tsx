import { ReactNode } from "react";

type FooterSocialLinkProps = {
    href: string;
    children: ReactNode;
};

const FooterSocialLink = ({ href, children }: FooterSocialLinkProps) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:bg-primary flex size-10 items-center justify-center rounded-md bg-white/10 text-white transition-colors"
        >
            {children}
        </a>
    );
};

export default FooterSocialLink;
