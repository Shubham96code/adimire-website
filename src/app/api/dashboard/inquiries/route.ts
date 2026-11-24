import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';

export async function GET(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req);
  if (errorResponse) return errorResponse;

  try {
    const [inquiries, projectUpdates] = await Promise.all([
      prisma.lead.findMany({
        where: {
          OR: [{ userId: user.id }, { email: user.email }],
        },
        include: {
          activities: {
            orderBy: { createdAt: 'desc' },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.projectUpdate.findMany({
        where: { userId: user.id },
        orderBy: { updatedAt: 'desc' },
      }),
    ]);

    return NextResponse.json({ inquiries, projectUpdates });
  } catch {
    return NextResponse.json({ error: 'Failed to load dashboard data.' }, { status: 500 });
  }
}
