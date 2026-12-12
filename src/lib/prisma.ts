import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

function getDatabaseUrl(): string | undefined {
  const dbUrl = process.env.DATABASE_URL || '';

  // On Vercel serverless functions, copy bundled SQLite db to writable /tmp/dev.db
  if (process.env.VERCEL && (!dbUrl || dbUrl.startsWith('file:'))) {
    const tmpDbPath = '/tmp/dev.db';
    if (!fs.existsSync(tmpDbPath)) {
      const configuredRel = dbUrl.startsWith('file:')
        ? dbUrl.replace(/^file:\.?\/?/, '')
        : '';
      const candidates = [
        path.resolve(process.cwd(), 'prisma', 'dev.db'),
        ...(configuredRel ? [path.resolve(process.cwd(), configuredRel)] : []),
      ];

      for (const candidate of candidates) {
        if (fs.existsSync(candidate)) {
          try {
            fs.copyFileSync(candidate, tmpDbPath);
            try {
              fs.chmodSync(tmpDbPath, 0o666);
            } catch {}
            break;
          } catch (e) {
            console.error('Failed to copy sqlite db to /tmp:', e);
          }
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
