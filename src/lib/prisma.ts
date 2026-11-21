import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

function getDatabaseUrl(): string | undefined {
  const dbUrl = process.env.DATABASE_URL || '';

  // If on Vercel and using SQLite, copy to /tmp which is the only writable directory on AWS Lambda
  if (process.env.VERCEL && dbUrl.startsWith('file:')) {
    const tmpDbPath = '/tmp/dev.db';
    if (!fs.existsSync(tmpDbPath)) {
      const cleanRelative = dbUrl.replace(/^file:\.?\/?/, '');
      const bundledPath = path.resolve(process.cwd(), cleanRelative);
      if (fs.existsSync(bundledPath)) {
        try {
          fs.copyFileSync(bundledPath, tmpDbPath);
          try {
            fs.chmodSync(tmpDbPath, 0o666);
          } catch {}
        } catch (e) {
          console.error('Failed to copy sqlite db to /tmp:', e);
        }
      }
    }
    return `file:${tmpDbPath}`;
  }

  return undefined;
}

function createPrismaClient(): PrismaClient {
  const resolvedUrl = getDatabaseUrl();

  if (resolvedUrl) {
    return new PrismaClient({
      datasources: {
        db: {
          url: resolvedUrl,
        },
      },
      log: ['error'],
    });
  }

  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });
}

export const prisma = globalForPrisma.prisma || createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
