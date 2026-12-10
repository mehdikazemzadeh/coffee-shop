import * as mongoose from "mongoose";

const MONGO_URI = "mongodb://localhost:27017/coffee-shop"



export const connectToDb = async () => {
    try {
        await mongoose.connect(MONGO_URI)
    } catch (error) {
        console.error(error)
        throw error
    }
}