import Image from "next/image";

const MainBgSvg = () => {
    return (
        <Image
            className="pointer-events-none absolute inset-x-0 -top-45 z-0 hidden h-auto w-full opacity-15 select-none md:inline-block"
            width={1920}
            height={818}
            src="/images/body-bg.png"
            alt="Body Bg"
            priority
        />
    );
};

export default MainBgSvg;
