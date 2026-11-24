import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { userRoleUpdateSchema } from '@/lib/validation';

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { user: currentAdmin, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const raw = await req.json();
    const parsed = userRoleUpdateSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid user update.' },
        { status: 400 }
      );
    }

    // Prevent administrator from modifying their own role or locking themselves out
    if (params.id === currentAdmin.id) {
      if (parsed.data.role !== undefined && parsed.data.role !== currentAdmin.role) {
        return NextResponse.json(
          { error: 'Administrators cannot modify their own role.' },
          { status: 400 }
        );
      }
      if (parsed.data.isActive === false) {
        return NextResponse.json(
          { error: 'Administrators cannot deactivate their own active account.' },
          { status: 400 }
        );
      }
    }

    const updated = await prisma.user.update({
      where: { id: params.id },
      data: {
        ...(parsed.data.role !== undefined && { role: parsed.data.role }),
        ...(parsed.data.isActive !== undefined && { isActive: parsed.data.isActive }),
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'USER_PERMISSIONS_UPDATED',
          entity: 'User',
          entityId: updated.id,
          performedBy: currentAdmin.email,
          details: JSON.stringify({
            targetEmail: updated.email,
            role: updated.role,
            isActive: updated.isActive,
          }),
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, user: updated });
  } catch {
    return NextResponse.json({ error: 'Unable to update user.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { user: currentAdmin, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  if (params.id === currentAdmin.id) {
    return NextResponse.json(
      { error: 'Administrators cannot delete their own account.' },
      { status: 400 }
    );
  }

  try {
    await prisma.user.delete({ where: { id: params.id } });
    try {
      await prisma.auditLog.create({
        data: {
          action: 'USER_DELETED',
          entity: 'User',
          entityId: params.id,
          performedBy: currentAdmin.email,
        },
      });
    } catch {
      // ignore
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete user.' }, { status: 500 });
  }
}
