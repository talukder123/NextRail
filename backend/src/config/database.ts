
import { MongoClient, Db } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is not defined in environment variables");
}

const client = new MongoClient(MONGODB_URI);

let db: Db;

const connectDB = async (): Promise<Db> => {
  try {
    await client.connect();

    db = client.db("NextRail");

    console.log("MongoDB Connected Successfully!");

    return db;
  } catch (error) {
    console.error("MongoDB Connection Failed:", error);
    process.exit(1);
  }
};

const getDB = (): Db => {
  if (!db) {
    throw new Error("Database is not connected yet");
  }

  return db;
};

export { connectDB, client, getDB };
