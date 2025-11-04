import mongoose from "mongoose";
import config from "../config";

export const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB host:", new URL(config.mongoUri).host);
    await mongoose.connect(config.mongoUri);
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1);
  }
};
