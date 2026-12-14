export type MegaMenuSubCategory = {
    id: string;
    title: string;
    slug: string;
};

export type MegaMenuCategory = {
    id: string;
    title: string;
    slug: string;
    subCategories: MegaMenuSubCategory[];
};
