import Image from "next/image";

const Hero = () => {
    return (
        <section className="mx-auto mt-6 w-full max-w-[1224px] px-4 sm:mt-14 md:mt-22 lg:mt-25">
            <Image
                className="h-auto w-full rounded-xl"
                width={1224}
                height={500}
                src="/images/Hero.png"
                alt="Hero Banner"
                priority
                sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1256px) calc(100vw - 32px), 1224px"
            />
        </section>
    );
};

export default Hero;
