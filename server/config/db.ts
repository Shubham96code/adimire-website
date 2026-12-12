import mongoose from 'mongoose';
import { seedDatabaseIfEmpty } from '../seed';

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose | null> | null;
  seeded: boolean;
  lastError: string | null;
}

const g = globalThis as unknown as { __adimireMongoCache?: MongooseCache };

const cache: MongooseCache = g.__adimireMongoCache || {
  conn: null,
  promise: null,
  seeded: false,
  lastError: null,
};

if (!g.__adimireMongoCache) {
  g.__adimireMongoCache = cache;
}

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

export function isDbConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

export function getLastDbError(): string | null {
  return cache.lastError;
}

export async function connectDB(): Promise<boolean> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    cache.lastError = null;
    return false;
  }

  if (mongoose.connection.readyState === 1 && cache.conn) {
    if (!cache.seeded) {
      await seedDatabaseIfEmpty();
      cache.seeded = true;
    }
    return true;
  }

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
      })
      .then(async (m) => {
        cache.conn = m;
        cache.lastError = null;
        if (!cache.seeded) {
          await seedDatabaseIfEmpty();
          cache.seeded = true;
        }
        return m;
      })
      .catch((err: unknown) => {
        cache.promise = null;
        cache.conn = null;
        cache.lastError = err instanceof Error ? err.message : 'MongoDB connection error';
        return null;
      });
  }

  const result = await cache.promise;
  return Boolean(result && mongoose.connection.readyState === 1);
}

export function resetMongoCacheForTests(): void {
  cache.conn = null;
  cache.promise = null;
  cache.seeded = false;
  cache.lastError = null;
}
