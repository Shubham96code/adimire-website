import mongoose, { Mongoose } from 'mongoose';

interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

const globalForMongo = globalThis as unknown as {
  __adimireMongooseCache?: MongooseCache;
};

const cache: MongooseCache = globalForMongo.__adimireMongooseCache || {
  conn: null,
  promise: null,
};

if (!globalForMongo.__adimireMongooseCache) {
  globalForMongo.__adimireMongooseCache = cache;
}

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI?.trim();
  return Boolean(uri && !uri.includes('<user>') && !uri.includes('<cluster>'));
}

/**
 * Connects to MongoDB via Mongoose when MONGODB_URI is configured.
 * Reuses a cached connection across Next.js hot reloads and serverless invocations.
 */
export async function connectMongo(): Promise<Mongoose> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not configured.');
  }

  if (cache.conn && mongoose.connection.readyState === 1) {
    return cache.conn;
  }

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
      })
      .then((instance) => instance);
  }

  try {
    cache.conn = await cache.promise;
    return cache.conn;
  } catch (err) {
    cache.promise = null;
    throw err;
  }
}

export async function checkMongoHealth(): Promise<{
  configured: boolean;
  connected: boolean;
  error?: string;
}> {
  if (!isMongoConfigured()) {
    return { configured: false, connected: false };
  }

  try {
    await connectMongo();
    return {
      configured: true,
      connected: mongoose.connection.readyState === 1,
    };
  } catch (err: unknown) {
    return {
      configured: true,
      connected: false,
      error: err instanceof Error ? err.message : 'Connection failed',
    };
  }
}
