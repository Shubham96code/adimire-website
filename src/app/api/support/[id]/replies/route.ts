import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { supportReplySchema } from '@/lib/validation';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req);
  if (errorResponse) return errorResponse;

  try {
    const ticket = await prisma.supportTicket.findUnique({
      where: { id: params.id },
      select: { id: true, userId: true, status: true },
    });

    if (!ticket) {
      return NextResponse.json({ error: 'Support ticket not found.' }, { status: 404 });
    }

    if (ticket.userId !== user.id && user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
    }

    const raw = await req.json();
    const parsed = supportReplySchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid reply message.' },
        { status: 400 }
      );
    }

    const nextStatus =
      user.role === 'ADMIN' && ticket.status === 'OPEN'
        ? 'IN_PROGRESS'
        : user.role !== 'ADMIN' && ticket.status === 'WAITING_CLIENT'
          ? 'IN_PROGRESS'
          : undefined;

    const [reply] = await prisma.$transaction([
      prisma.supportReply.create({
        data: {
          ticketId: ticket.id,
          authorId: user.id,
          authorName: user.name,
          authorRole: user.role,
          message: parsed.data.message,
        },
      }),
      prisma.supportTicket.update({
        where: { id: ticket.id },
        data: {
          ...(nextStatus ? { status: nextStatus } : {}),
          updatedAt: new Date(),
        },
      }),
    ]);

    return NextResponse.json({ success: true, reply }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to post support reply.' }, { status: 500 });
  }
}
