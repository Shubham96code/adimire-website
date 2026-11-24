import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';

const VALID_APP_STATUSES = new Set([
  'PENDING',
  'REVIEWING',
  'INTERVIEW',
  'ACCEPTED',
  'REJECTED',
]);

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const { status, notes } = body;

    if (status !== undefined && !VALID_APP_STATUSES.has(status)) {
      return NextResponse.json({ error: 'Invalid application status.' }, { status: 400 });
    }

    const updated = await prisma.jobApplication.update({
      where: { id: params.id },
      data: {
        ...(status !== undefined && { status }),
        ...(notes !== undefined && { notes: String(notes) }),
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'APPLICATION_UPDATED',
          entity: 'JobApplication',
          entityId: updated.id,
          performedBy: user.email,
          details: JSON.stringify({ status: updated.status }),
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, application: updated });
  } catch {
    return NextResponse.json({ error: 'Failed to update application.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    await prisma.jobApplication.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete application.' }, { status: 500 });
  }
}
