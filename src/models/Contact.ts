import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 50,
        },
        phone: {
            type: String,
            required: true,
            trim: true,
            minlength: 10,
            maxlength: 11,
        },
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            maxlength: 254,
        },
        subject: {
            type: String,
            required: true,
            trim: true,
            minlength: 6,
            maxlength: 50,
        },
        content: {
            type: String,
            required: true,
            trim: true,
            minlength: 8,
            maxlength: 800,
        },
        isRead: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    },
);

const Contact =
    mongoose.models.Contact || mongoose.model("Contact", ContactSchema);

export default Contact;
