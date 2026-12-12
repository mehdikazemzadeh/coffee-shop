import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "عنوان دسته‌بندی الزامی است"],
        trim: true,
        minlength: [3, "عنوان باید حداقل ۳ کاراکتر داشته باشد"],
    },
    slug: {
        type: String,
        required: [true, "اسلاگ الزامی است"],
        trim: true,
        unique: true,
        lowercase: true,
        minlength: [2, "اسلاگ باید حداقل ۲ کاراکتر داشته باشد"],
    },
    parent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        default: null,
    },

    sortOrder: {
        type: Number,
        default: 0,
        min: [0, "ترتیب نمایش نمی‌تواند منفی باشد"],
    },

    isActive: {
        type: Boolean,
        default: false,
    },
    description: {
        type: String,
        trim: true,
        minlength: [12, "توضیحات باید حداقل 12 کاراکتر داشته باشد"],
        default: "",
    }
}, {
    timestamps: true,
});

const Category = mongoose.models.Category || mongoose.model("Category", CategorySchema);

export default Category;