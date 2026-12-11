import {
    LayoutDashboard,
    ShoppingBag,
    Tags,
    ShoppingCart,
    Users,
    Store,
    TicketPercent,
    Star,
    Newspaper,
    Settings,
    House, ShoppingBasket,
} from "lucide-react";

export const adminNavigation = [
    {
        id: 1,
        title: "داشبورد",
        href: "/admin",
        icon: "layout-dashboard",
    },
    {
        id: 2,
        title: "محصولات",
        href: "/admin/products",
        icon: "shopping-bag",
    },
    {
        id: 3,
        title: "دسته‌بندی‌ها",
        href: "/admin/categories",
        icon: "tags",
    },
    {
        id: 4,
        title: "سفارش‌ها",
        href: "/admin/orders",
        icon: "shopping-cart",
    },
    {
        id: 5,
        title: "مشتریان",
        href: "/admin/customers",
        icon: "users",
    },
    {
        id: 6,
        title: "فروشندگان",
        href: "/admin/sellers",
        icon: "store",
    },
    {
        id: 7,
        title: "تخفیف‌ها",
        href: "/admin/discounts",
        icon: "ticket-percent",
    },
    {
        id: 8,
        title: "نظرات",
        href: "/admin/reviews",
        icon: "star",
    },
    {
        id: 9,
        title: "مدیریت بلاگ",
        href: "/admin/blog",
        icon: "newspaper",
    },
    {
        id: 10,
        title: "تنظیمات",
        href: "/admin/settings",
        icon: "settings",
    },
    {
        id: 11,
        title: "مشاهده فروشگاه",
        href: "/",
        icon: "house",
    },
];

export const sellerNavigation = [
    {
        title: "داشبورد",
        href: "/seller",
        icon: LayoutDashboard,
    },
    {
        title: "محصولات من",
        href: "/seller/products",
        icon: ShoppingBasket,
    },
];