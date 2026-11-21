import { PrismaClient } from '@prisma/client';
import path from 'path';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

function createPrismaClient(): PrismaClient {
  const dbUrl = process.env.DATABASE_URL || '';
  
  // If running on Vercel with a relative SQLite path, resolve to absolute /var/task path
  if (dbUrl.startsWith('file:') && !dbUrl.startsWith('file:/')) {
    const cleanRelative = dbUrl.replace(/^file:\.?\/?/, '');
    const absolutePath = path.resolve(process.cwd(), cleanRelative);
    return new PrismaClient({
      datasources: {
        db: {
          url: `file:${absolutePath}`,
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
