// src/db/index.js
import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGODB_URL;
  if (!uri) {
    throw new Error("MONGODB_URL not set in .env");
  }
  try {
    await mongoose.connect(uri, {
      // mongoose 8+ uses defaults fine; but still can pass options if needed
    });
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    throw err;
  }
};

export default connectDB;
