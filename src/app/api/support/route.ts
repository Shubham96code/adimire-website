import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { checkRateLimit } from '@/lib/rate-limit';
import { supportTicketSchema } from '@/lib/validation';

export async function GET(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req);
  if (errorResponse) return errorResponse;

  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status')?.trim();
    const priority = searchParams.get('priority')?.trim();

    const where: Record<string, unknown> = {};
    if (user.role !== 'ADMIN') {
      where.userId = user.id;
    }
    if (status && status !== 'ALL') {
      where.status = status;
    }
    if (priority && priority !== 'ALL') {
      where.priority = priority;
    }

    const tickets = await prisma.supportTicket.findMany({
      where,
      include: {
        user: {
          select: { id: true, name: true, email: true, company: true },
        },
        replies: {
          orderBy: { createdAt: 'asc' },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    return NextResponse.json({ tickets });
  } catch {
    return NextResponse.json({ error: 'Failed to load support tickets.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(req, 'support_ticket_create', 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Please wait ${limit.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  const { user, errorResponse } = await requireApiRole(req);
  if (errorResponse) return errorResponse;

  try {
    const raw = await req.json();
    const parsed = supportTicketSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid support request input.' },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const ticket = await prisma.supportTicket.create({
      data: {
        userId: user.id,
        subject: d.subject,
        category: d.category,
        priority: d.priority,
        status: 'OPEN',
        description: d.description,
      },
      include: {
        user: {
          select: { id: true, name: true, email: true, company: true },
        },
        replies: true,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'SUPPORT_TICKET_CREATED',
          entity: 'SupportTicket',
          entityId: ticket.id,
          performedBy: user.email,
          details: JSON.stringify({ category: d.category, priority: d.priority }),
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, ticket }, { status: 201 });
  } catch (error) {
    console.error('Support ticket create error:', error);
    return NextResponse.json({ error: 'Failed to create support request.' }, { status: 500 });
  }
}
