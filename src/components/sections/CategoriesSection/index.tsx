import Image from "next/image";
import Link from "next/link";


type categoriesItemsType = {
    id: number;
    src: string;
    label: string;
    href: string;

}

const categoriesItems: categoriesItemsType[] = [
    {
        id: 1,
        src: "/images/categories/category1.png",
        label: "قهوه دمی و اسپرسو",
        href: "/",
    },
    {
        id: 2,
        src: "/images/categories/category2.png",
        label: "لوازم جانبی و تجهیزات",
        href: "/",
    },
    {
        id: 3,
        src: "/images/categories/category3.png",
        label: "اسپرسو ساز",
        href: "/",
    },
    {
        id: 4,
        src: "/images/categories/category4.png",
        label: "پک تستر قهوه",
        href: "/",
    },
    {
        id: 5,
        src: "/images/categories/category5.png",
        label: "قهوه ترک",
        href: "/",
    },
];

const Index = () => {
    return (
        <div className="grid grid-cols-3 gap-y-6  md:grid-cols-3 lg:grid-cols-5">
            {categoriesItems.map((item, index) => (
                <Link
                    key={item.id}
                    className={`text-foreground flex flex-col items-center gap-2 `}
                    href={item.href}
                >
                    <Image
                        width={200}
                        height={200}
                        src={item.src}
                        alt={item.label}
                        loading="lazy"
                        className="h-25 w-25 sm:h-32 sm:w-32 md:h-40 md:w-40 xl:h-50 xl:w-50"
                    />
                    <span className="md:text-md text-center text-sm font-medium lg:text-md xl:text-lg">
                        {item.label}
                    </span>
                </Link>
            ))}
        </div>
    );
};

export default Index;