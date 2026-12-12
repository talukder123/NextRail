
import { MongoClient } from "mongodb";
import "dotenv/config";

const client = new MongoClient(process.env.MONGODB_URI!);

export const db = client.db("NextRail");

export async function connectDB() {
  try {
    await client.connect();

    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.error("MongoDB Connection Failed:", error);
    process.exit(1);
  }
}

export async function disconnectDB() {
  await client.close();
}