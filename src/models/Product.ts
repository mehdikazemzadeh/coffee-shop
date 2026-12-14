import mongoose from "mongoose";
import Category from "@/models/Category";

const ProductAttributeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "عنوان ویژگی الزامی است."],
            trim: true,
            minlengthLength: [1, "عنوان ویژگی نمی‌تواند خالی باشد."],
            maxlength: [50, "عنوان ویژگی حداکثر ۵۰ کاراکتر است."],
        },

        value: {
            type: String,
            required: [true, "مقدار ویژگی الزامی است."],
            trim: true,
            minlengthLength: [1, "مقدار ویژگی نمی‌تواند خالی باشد."],
            maxlength: [200, "مقدار ویژگی حداکثر ۲۰۰ کاراکتر است."],
        },
    },
    { _id: false },
);

const ProductSchema = new mongoose.Schema(
    {
        // اطلاعات عمومی
        title: {
            type: String,
            required: [true, "عنوان محصول الزامی است."],
            trim: true,
            minlengthLength: [3, "عنوان محصول حداقل ۳ کاراکتر است."],
            maxlength: [120, "عنوان محصول حداکثر ۱۲۰ کاراکتر است."],
        },

        slug: {
            type: String,
            required: [true, "اسلاگ محصول الزامی است."],
            trim: true,
            maxlength: [180, "اسلاگ محصول بیش از حد طولانی است."],
            unique: true,
        },

        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: Category.modelName,
            required: [true, "انتخاب دسته‌بندی الزامی است."],
        },

        subcategory: {
            type: mongoose.Schema.Types.ObjectId,
            ref: Category.modelName,
            default: null,
        },

        brand: {
            type: String,
            trim: true,
            maxlength: [80, "نام برند حداکثر ۸۰ کاراکتر است."],
            default: "",
        },

        shortDescription: {
            type: String,
            trim: true,
            maxlength: [250, "توضیحات کوتاه حداکثر ۲۵۰ کاراکتر است."],
            default: "",
        },

        description: {
            type: String,
            required: [true, "توضیحات محصول الزامی است."],
            trim: true,
            minlengthLength: [10, "توضیحات محصول حداقل ۱۰ کاراکتر است."],
            maxlength: [10000, "توضیحات محصول حداکثر ۱۰۰۰۰ کاراکتر است."],
        },

        images: {
            type: [
                {
                    type: String,
                    trim: true,
                    minlengthLength: [1, "آدرس تصویر معتبر نیست."],
                    maxlength: [2048, "آدرس تصویر بیش از حد طولانی است."],
                },
            ],
            required: [true, "تصویر محصول الزامی است."],
            validate: [
                {
                    validator: (images: string[]) => images.length >= 1,
                    message: "محصول باید حداقل یک تصویر داشته باشد.",
                },
                {
                    validator: (images: string[]) => images.length <= 8,
                    message: "حداکثر ۸ تصویر برای هر محصول مجاز است.",
                },
            ],
        },

        // قیمت و موجودی
        price: {
            type: Number,
            required: [true, "قیمت محصول الزامی است."],
            minlength: [0, "قیمت نمی‌تواند منفی باشد."],
            maxlength: Number.MAX_SAFE_INTEGER,
            validate: {
                validator: Number.isSafeInteger,
                message: "قیمت باید یک عدد صحیح معتبر باشد.",
            },
        },

        discountPercent: {
            type: Number,
            default: 0,
            minlength: [0, "تخفیف نمی‌تواند کمتر از صفر باشد."],
            maxlength: [100, "تخفیف نمی‌تواند بیشتر از ۱۰۰ درصد باشد."],
        },

        stock: {
            type: Number,
            required: [true, "موجودی محصول الزامی است."],
            default: 0,
            minlength: [0, "موجودی نمی‌تواند منفی باشد."],
            maxlength: Number.MAX_SAFE_INTEGER,
            validate: {
                validator: Number.isSafeInteger,
                message: "موجودی باید یک عدد صحیح باشد.",
            },
        },

        sku: {
            type: String,
            trim: true,
            maxlength: [64, "کد محصول حداکثر ۶۴ کاراکتر است."],
            set: (value: string) => value?.trim() || undefined,
            sparse: true,
            unique: true,
        },

        // ویژگی‌های اختصاصی
        attributes: {
            type: [ProductAttributeSchema],
            default: [],
            validate: {
                validator: (attributes: { name: string, value: string }[]) => attributes.length <= 30,
                message: "حداکثر ۳۰ ویژگی برای هر محصول مجاز است.",
            },
        },

        // تنظیمات انتشار
        status: {
            type: String,
            enum: {
                values: ["draft", "published", "archived"],
                message: "وضعیت انتخاب‌شده معتبر نیست.",
            },
            default: "draft",
        },

        publishedAt: {
            type: Date,
            default: null,
        },

        isFeatured: {
            type: Boolean,
            default: false,
        },

        tags: {
            type: [
                {
                    type: String,
                    trim: true,
                    minlengthLength: 1,
                    maxlength: 30,
                },
            ],
            default: [],
            validate: {
                validator: (tags: string[]) => tags.length <= 10,
                message: "حداکثر ۱۰ برچسب برای هر محصول مجاز است.",
            },
        },
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    },
);

// محاسبه قیمت نهایی با احتساب تخفیف
ProductSchema.virtual("finalPrice").get(function() {
    return Math.round(this.price * (1 - this.discountPercent / 100));
});

const Product =
    mongoose.models.Product ||
    mongoose.model("Product", ProductSchema);

export default Product;