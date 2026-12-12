import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { projectUpdatePatchSchema } from '@/lib/validation';

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const raw = await req.json();
    const parsed = projectUpdatePatchSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid project update payload.' },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const resolvedProgress =
      d.status === 'DELIVERED' && d.progress === undefined ? 100 : d.progress;

    const update = await prisma.projectUpdate.update({
      where: { id: params.id },
      data: {
        ...(d.projectName !== undefined && { projectName: d.projectName }),
        ...(d.status !== undefined && { status: d.status }),
        ...(d.milestone !== undefined && { milestone: d.milestone }),
        ...(d.summary !== undefined && { summary: d.summary }),
        ...(resolvedProgress !== undefined && { progress: resolvedProgress }),
        updatedBy: user.name,
      },
      include: {
        user: {
          select: { id: true, name: true, email: true, company: true },
        },
      },
    });

    return NextResponse.json({ success: true, update });
  } catch {
    return NextResponse.json({ error: 'Failed to update milestone.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    await prisma.projectUpdate.delete({ where: { id: params.id } });
    try {
      await prisma.auditLog.create({
        data: {
          action: 'PROJECT_UPDATE_DELETED',
          entity: 'ProjectUpdate',
          entityId: params.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }
    return NextResponse.json({ success: true, message: 'Milestone removed.' });
  } catch {
    return NextResponse.json({ error: 'Failed to delete milestone.' }, { status: 500 });
  }
}
