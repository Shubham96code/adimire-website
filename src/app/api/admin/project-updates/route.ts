import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { projectUpdateSchema } from '@/lib/validation';

export async function GET(req: NextRequest) {
  const { errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const updates = await prisma.projectUpdate.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true, company: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ updates });
  } catch {
    return NextResponse.json({ error: 'Failed to load project updates.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const raw = await req.json();
    const parsed = projectUpdateSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid project update data.' },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const progress = d.status === 'DELIVERED' ? 100 : d.progress;

    const update = await prisma.projectUpdate.create({
      data: {
        userId: d.userId,
        projectName: d.projectName,
        status: d.status,
        milestone: d.milestone,
        summary: d.summary,
        progress,
        updatedBy: user.name,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'PROJECT_UPDATE_PUBLISHED',
          entity: 'ProjectUpdate',
          entityId: update.id,
          performedBy: user.email,
          details: JSON.stringify({
            projectName: update.projectName,
            status: update.status,
            progress: update.progress,
          }),
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, update }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to publish project update.' }, { status: 500 });
  }
}
