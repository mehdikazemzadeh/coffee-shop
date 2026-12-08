export type ProductCardProps = {
    id: string;
    slug: string;
    name: string;
    description?: string;

    image: {
        url: string;
        alt: string;
    };

    price: number;
    discount?: {
        percentage: number;
        expiresAt?: Date;
    };

    inventory: {
        count: number;
        isAvailable: boolean;
    };

    category: {
        name: string;
        slug: string;
    };

    attributes: {
        roastLevel: "light" | "medium" | "dark";
        flavorNotes: string[];
        bitterness: number; // 1 - 10
    };

    rating?: {
        average: number;
        count: number;
    };

    badges?: ("new" | "bestseller" | "limited")[];

    isFavorite?: boolean;
};
