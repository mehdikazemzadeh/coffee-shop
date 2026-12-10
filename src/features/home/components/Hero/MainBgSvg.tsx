import Image from "next/image";

const MainBgSvg = () => {
    return (
        <Image
            className="pointer-events-none  select-none absolute inset-x-0 -top-45 z-0 h-auto w-full opacity-15"
            width={1920}
            height={818}
            src="/images/body-bg.png"
            alt="Body Bg"
        />
    );
};

export default MainBgSvg;