import BlogCard from "@/features/blog/components/BlogCard";

const BlogCardSection = () => {
    return (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 md:gap-3 lg:grid-cols-4 lg:gap-3 xl:gap-4 2xl:gap-5">
            {Array.from({ length: 4 }).map((_, index) => (
                <BlogCard key={index} />
            ))}
        </div>
    );
};

export default BlogCardSection;
