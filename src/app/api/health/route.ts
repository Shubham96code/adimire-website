import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { checkMongoHealth } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const [usersCount, mongo] = await Promise.all([
      prisma.user.count(),
      checkMongoHealth(),
    ]);

    return NextResponse.json(
      {
        ok: true,
        service: 'adimire-ent-web',
        database: {
          active: 'prisma-sqlite',
          connected: true,
          users: usersCount,
        },
        mongodb: mongo,
        timestamp: new Date().toISOString(),
      },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err: unknown) {
    return NextResponse.json(
      {
        ok: false,
        database: {
          active: 'prisma-sqlite',
          connected: false,
          error: err instanceof Error ? err.message : 'Database check failed',
        },
        timestamp: new Date().toISOString(),
      },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
