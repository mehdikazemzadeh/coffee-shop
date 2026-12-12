import type { Metadata } from "next";

type OpenGraphOptions = {
    title: string;
    description: string;
    image?: string;
    url: string;
};

export function createPageMetadata({
    title,
    description,
    image = "/images/og/default.jpg",
    url,
}: OpenGraphOptions): Metadata {
    return {
        title,
        description,
        alternates: {
            canonical: url,
        },

        openGraph: {
            type: "website",
            locale: "fa_IR",
            siteName: "Golden Coffee",
            title,
            description,
            url,
            images: [
                {
                    url: image,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },

        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
        },
    };
}

// export async function generateMetadata({ params }: Props) {
//     const { slug } = await params;
//     const product = await getProductBySlug(slug);
//
//     if (!product) {
//         return {
//             title: "محصول پیدا نشد",
//             robots: { index: false, follow: false },
//         };
//     }
//
//     return createPageMetadata({
//         title: `خرید ${product.name}`,
//         description: product.description.slice(0, 155),
//         image: product.images[0],
//         url: `/products/${slug}`,
//     });
// }
