import mongoose, { Connection } from "mongoose";
import { Error } from "mongoose";
const mongo_uri = process.env.MONGO_URI!

if(!mongo_uri) {
    throw new Error("Please define mongodb uri variable in .env file.")
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { connection: null, promise: null };
}

export const dbConnection = async (): Promise<Connection> => {
  if (cached.connection) {
    console.log("✅ Database is already connected");
    return cached.connection;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(mongo_uri);
  }

  try {
    await cached.promise;
    cached.connection = mongoose.connection;
    console.log("✅ Database connected successfully");
  } catch (error) {
    cached.promise = null;
    throw new Error((error as Error).message || "❌ MongoDB connection failed");
  }

  return cached.connection;
};