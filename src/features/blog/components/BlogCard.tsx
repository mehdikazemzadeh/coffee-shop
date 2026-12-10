import Image from "next/image";
import Link from "next/link";
import LogoType from "@/components/svgs/logos/LogoType";

const BlogCard = () => {
    return (
        <div className="bg-bg-surface text-foreground shadow-normal flex items-start gap-x-2.5 rounded-2xl p-2.5 md:block">
            <div className="group relative overflow-hidden rounded-t-2xl rounded-br-2xl rounded-bl-4xl">
                <Link href="/blog" className="">
                    <Image
                        width={280}
                        height={186}
                        src="/images/blogs/blog-1.png"
                        className="h-32.5 w-32.5 rounded-t-2xl rounded-br-2xl rounded-bl-4xl object-cover md:h-40 md:w-60 lg:h-46.5 lg:w-70"
                        alt="طرز تهیه قهوه دمی با دستگاه اروپرس"
                    />

                    <div className="lg:flex-center invisible absolute inset-0 hidden bg-linear-to-r from-orange-200/80 to-orange-300/80 text-[#78350F] opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                        <LogoType className="text-[#78350F]" />
                    </div>
                </Link>
            </div>

            <div className="flex h-full w-2/3 flex-col items-start justify-between pt-3 pb-1.5 md:h-auto md:w-auto md:flex-row md:items-center md:justify-between">
                <h3 className="hover:text-primary h-14 text-sm font-medium transition-colors md:text-base">
                    <Link className="line-clamp-2" href="/blog">
                        طرز تهیه قهوه دمی با دستگاه اروپرس
                    </Link>
                </h3>

                <span className="bg-border-default h-px w-full rounded-full md:h-15 md:w-px"></span>

                <div className="flex w-full items-center justify-between pl-1.5 text-emerald-700 md:w-auto md:flex-col md:pr-5 md:pl-4.5 dark:text-teal-500">
                    <div className="flex gap-x-1 md:flex-col">
                        <span className="text-xs md:text-base md:font-medium">
                            21
                        </span>
                        <span className="text-xs">مرداد</span>
                        <span className="text-xs">1406</span>
                    </div>

                    <div className="text-primary bg-primary/10 rounded-md px-2 py-1 text-xs md:hidden">
                        <Link href="/blog">مطالعه</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogCard;
