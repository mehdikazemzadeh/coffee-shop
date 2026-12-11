import mongoose from "mongoose";

const MONGO_URI = process.env.MONGODB_URI;

if (!MONGO_URI) {
    throw new Error("MONGODB_URI is not defined in environment variables");
}

export const connectToDb = async () => {
    try {
        await mongoose.connect(MONGO_URI);
    } catch (error) {
        console.error(error);
        throw error;
    }
};
