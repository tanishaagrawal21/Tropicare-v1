import "server-only";
import { MongoClient } from "mongodb";

const DB_NAME = "tropicare";

// The connection is created on first use and kept on globalThis, so hot reloads in dev and
// repeat requests on Vercel reuse one connection instead of opening a new one every time.
export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");

  if (!globalThis._mongoClientPromise) {
    globalThis._mongoClientPromise = new MongoClient(uri).connect().catch((err) => {
      globalThis._mongoClientPromise = undefined; // allow a retry on the next request
      throw err;
    });
  }
  const client = await globalThis._mongoClientPromise;
  return client.db(DB_NAME);
}
