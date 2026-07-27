import mongoose from "mongoose";
import { DB_URL } from "../../config/config.service.js";

export const connectDB = async () => {
    await mongoose.connect(DB_URL);
    console.log("Mongo Connected");
};