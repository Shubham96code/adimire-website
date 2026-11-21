import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getSessionFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search');

    const where: any = {};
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
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch leads' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, company, service, budget, message } = body;

    if (!fullName || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email and project description are required.' },
        { status: 400 }
      );
    }

    // Basic email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
    }

    const lead = await prisma.lead.create({
      data: {
        fullName,
        email,
        phone: phone || null,
        company: company || null,
        service: service || 'General Inquiry',
        budget: budget || null,
        message,
        status: 'NEW',
        activities: {
          create: {
            action: 'Lead Submitted Online',
            notes: `Inquiry submitted for ${service || 'General'}. Budget: ${budget || 'Unspecified'}.`,
            performedBy: 'Public Web Form',
          },
        },
      },
    });

    // Create system audit log
    await prisma.auditLog.create({
      data: {
        action: 'LEAD_RECEIVED',
        entity: 'Lead',
        entityId: lead.id,
        performedBy: fullName,
        details: JSON.stringify({ email, service, company }),
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Inquiry registered successfully.',
      lead: { id: lead.id, fullName: lead.fullName, status: lead.status },
    });
  } catch (error: any) {
    console.error('Lead submission error:', error);
    return NextResponse.json(
      { error: error.message || 'Server error processing lead.' },
      { status: 500 }
    );
  }
}
