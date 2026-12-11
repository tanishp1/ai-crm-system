import mongoose from "mongoose";

const MongoDB_URI = process.env.MONGO_URI;

if (!MongoDB_URI) {
  throw new Error("Mongodb uri is missing");
}

const cached = globalThis as typeof globalThis & {
  mongooseCache?: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  };
};

const cache = (cached.mongooseCache ??= {
  conn: null,
  promise: null,
});

export async function connectDB() {
  if (cache.conn) {
    return cache.conn;
  }
  if (!cache.promise) {
    cache.promise = mongoose.connect(MongoDB_URI!);
  }
  cache.conn = await cache.promise;
  console.log("mongodb is connect successfully");
  return cache.conn;
}
