import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { checkRateLimit } from '@/lib/rate-limit';
import { demoRequestSchema } from '@/lib/validation';

export async function GET(req: NextRequest) {
  const { errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const demos = await prisma.demoRequest.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ demos });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch demo requests.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(req, 'public_demo', 6, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Wait ${limit.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const raw = await req.json();
    if (raw.website_hp && String(raw.website_hp).trim().length > 0) {
      return NextResponse.json({ error: 'Spam detected.' }, { status: 400 });
    }

    const parsed = demoRequestSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid demo request fields.' },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const demo = await prisma.demoRequest.create({
      data: {
        fullName: d.fullName,
        email: d.email,
        phone: d.phone,
        company: d.company || null,
        product: d.product,
        teamSize: d.teamSize || null,
        preferredDate: d.preferredDate || null,
        message: d.message || null,
        status: 'PENDING',
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'DEMO_REQUESTED',
          entity: 'DemoRequest',
          entityId: demo.id,
          performedBy: d.email,
          details: JSON.stringify({ product: d.product }),
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, demo }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to register demo request.' }, { status: 500 });
  }
}
