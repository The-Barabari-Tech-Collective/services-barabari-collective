import "server-only";
import { MongoClient, type Db } from "mongodb";

/**
 * One MongoClient per server process. In development, hot reloads re-run this
 * module, so the connection is kept on globalThis to avoid opening a new pool
 * on every edit. Serverless platforms (Vercel) reuse it across warm invocations.
 */
const globalForMongo = globalThis as unknown as {
  _barabariMongo?: Promise<MongoClient>;
};

export function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI);
}

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");

  if (!globalForMongo._barabariMongo) {
    const client = new MongoClient(uri, {
      appName: "barabari-services-site",
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    });
    globalForMongo._barabariMongo = client.connect().catch((err) => {
      // Let the next request retry instead of caching a failed connection.
      globalForMongo._barabariMongo = undefined;
      throw err;
    });
  }

  const client = await globalForMongo._barabariMongo;
  return client.db(process.env.MONGODB_DB || "barabari");
}
