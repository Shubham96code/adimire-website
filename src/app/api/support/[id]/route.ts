import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { supportPatchSchema } from '@/lib/validation';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req);
  if (errorResponse) return errorResponse;

  try {
    const ticket = await prisma.supportTicket.findUnique({
      where: { id: params.id },
      include: {
        user: { select: { id: true, name: true, email: true, company: true } },
        replies: { orderBy: { createdAt: 'asc' } },
      },
    });

    if (!ticket) {
      return NextResponse.json({ error: 'Support ticket not found.' }, { status: 404 });
    }
    if (ticket.userId !== user.id && user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
    }

    return NextResponse.json({ ticket });
  } catch {
    return NextResponse.json({ error: 'Failed to load support ticket.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const raw = await req.json();
    const parsed = supportPatchSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid ticket update payload.' },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const ticket = await prisma.supportTicket.update({
      where: { id: params.id },
      data: {
        ...(d.status !== undefined && { status: d.status }),
        ...(d.priority !== undefined && { priority: d.priority }),
        ...(d.adminNotes !== undefined && { adminNotes: d.adminNotes }),
      },
      include: {
        user: { select: { id: true, name: true, email: true, company: true } },
        replies: { orderBy: { createdAt: 'asc' } },
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'SUPPORT_TICKET_UPDATED',
          entity: 'SupportTicket',
          entityId: ticket.id,
          performedBy: user.email,
          details: JSON.stringify({ status: ticket.status, priority: ticket.priority }),
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, ticket });
  } catch {
    return NextResponse.json({ error: 'Failed to update support ticket.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    await prisma.supportTicket.delete({ where: { id: params.id } });
    try {
      await prisma.auditLog.create({
        data: {
          action: 'SUPPORT_TICKET_DELETED',
          entity: 'SupportTicket',
          entityId: params.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }
    return NextResponse.json({ success: true, message: 'Support ticket removed.' });
  } catch {
    return NextResponse.json({ error: 'Failed to delete support ticket.' }, { status: 500 });
  }
}
