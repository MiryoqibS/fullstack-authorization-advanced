import { ENV } from "./env.js";
import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(ENV.MONGO_URI, {});
    } catch (error) {
        throw error;
    }
};