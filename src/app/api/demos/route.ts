import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { checkRateLimit } from '@/lib/rate-limit';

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
    const body = await req.json();
    const { fullName, email, phone, company, product, teamSize, preferredDate, message, website_hp } = body;

    if (website_hp && String(website_hp).trim().length > 0) {
      return NextResponse.json({ error: 'Spam detected.' }, { status: 400 });
    }

    if (!fullName || !email || !phone || !product) {
      return NextResponse.json(
        { error: 'Name, email, phone, and solution selection are required.' },
        { status: 400 }
      );
    }

    const demo = await prisma.demoRequest.create({
      data: {
        fullName: String(fullName).trim(),
        email: String(email).trim().toLowerCase(),
        phone: String(phone).trim(),
        company: company ? String(company).trim() : null,
        product: String(product).trim(),
        teamSize: teamSize ? String(teamSize).trim() : null,
        preferredDate: preferredDate ? String(preferredDate).trim() : null,
        message: message ? String(message).trim() : null,
        status: 'PENDING',
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'DEMO_REQUESTED',
          entity: 'DemoRequest',
          entityId: demo.id,
          performedBy: String(email),
          details: JSON.stringify({ product }),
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
