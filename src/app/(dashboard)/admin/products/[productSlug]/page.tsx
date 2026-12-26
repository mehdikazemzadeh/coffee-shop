import { getProductById } from "@/features/dashboard/admin/products/data/product";

interface PageProps {
    params: Promise<
        {
            productSlug: string;
        }
    >
}

const Page = async ({params}: PageProps) => {

    const {productSlug} = await params;

    const product = await getProductById(productSlug)



    return (
        <div>

        </div>
    );
};

export default Page;