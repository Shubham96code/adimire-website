import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthenticatedUser, requireApiRole } from '@/lib/rbac';
import { checkRateLimit } from '@/lib/rate-limit';
import { inquirySchema } from '@/lib/validation';

export async function GET(req: NextRequest) {
  const { errorResponse } = await requireApiRole(req, ['ADMIN', 'EDITOR']);
  if (errorResponse) return errorResponse;

  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search')?.trim();

    const where: Record<string, unknown> = {};
    if (status && status !== 'ALL') {
      where.status = status;
    }
    if (search) {
      where.OR = [
        { fullName: { contains: search } },
        { email: { contains: search } },
        { company: { contains: search } },
      ];
    }

    const leads = await prisma.lead.findMany({
      where,
      include: {
        activities: {
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ leads });
  } catch (error) {
    console.error('Fetch leads error:', error);
    return NextResponse.json({ error: 'Failed to fetch inquiries.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(req, 'public_inquiries', 8, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Rate limit exceeded. Please wait ${limit.retryAfterSec}s before submitting again.` },
      { status: 429 }
    );
  }

  try {
    const raw = await req.json();
    if (raw.website_hp && String(raw.website_hp).trim().length > 0) {
      return NextResponse.json({ error: 'Spam check rejected submission.' }, { status: 400 });
    }

    const parsed = inquirySchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid inquiry fields.' },
        { status: 400 }
      );
    }

    const { fullName, email, phone, company, service, budget, message, source } = parsed.data;
    const currentUser = await getAuthenticatedUser(req);

    // Associate inquiry with logged-in user or matching user record if any
    let linkedUserId: string | null = currentUser ? currentUser.id : null;
    if (!linkedUserId) {
      const matchedUser = await prisma.user.findUnique({
        where: { email },
        select: { id: true },
      });
      if (matchedUser) linkedUserId = matchedUser.id;
    }

    const lead = await prisma.lead.create({
      data: {
        userId: linkedUserId,
        fullName,
        email,
        phone: phone || null,
        company: company || null,
        service,
        budget: budget || null,
        message,
        source: source || 'contact_form',
        status: 'NEW',
        activities: {
          create: {
            action: 'Inquiry Registered',
            notes: `Submitted for ${service}. Budget: ${budget || 'Not specified'}.`,
            performedBy: currentUser ? currentUser.email : 'Public Contact Form',
          },
        },
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'INQUIRY_SUBMITTED',
          entity: 'Lead',
          entityId: lead.id,
          performedBy: email,
          details: JSON.stringify({ service, company: company || null }),
        },
      });
    } catch {
      // Non-blocking audit log
    }

    return NextResponse.json({
      success: true,
      emailSent: Boolean(process.env.SMTP_HOST),
      message: 'Your inquiry has been saved securely to our operations queue.',
      lead: { id: lead.id, fullName: lead.fullName, status: lead.status },
    });
  } catch (error) {
    console.error('Inquiry submission error:', error);
    return NextResponse.json({ error: 'Unable to save inquiry right now.' }, { status: 500 });
  }
}
