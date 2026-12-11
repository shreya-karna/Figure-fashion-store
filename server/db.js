import mongoose from "mongoose";

export async function connectDatabase() {
  if (!process.env.MONGODB_URI) {
    console.warn("MONGODB_URI is not set; database features are unavailable.");
    return false;
  }
  await mongoose.connect(process.env.MONGODB_URI);
  console.info("MongoDB connected.");
  return true;
}
