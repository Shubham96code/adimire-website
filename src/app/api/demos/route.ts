import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getSessionFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const demos = await prisma.demoRequest.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ demos });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch demo requests' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, company, product, teamSize, preferredDate, message } = body;

    if (!fullName || !email || !phone || !product) {
      return NextResponse.json(
        { error: 'Name, email, phone and product selection are required.' },
        { status: 400 }
      );
    }

    const demo = await prisma.demoRequest.create({
      data: {
        fullName,
        email,
        phone,
        company: company || null,
        product,
        teamSize: teamSize || null,
        preferredDate: preferredDate || null,
        message: message || null,
        status: 'PENDING',
      },
    });

    await prisma.auditLog.create({
      data: {
        action: 'DEMO_REQUESTED',
        entity: 'DemoRequest',
        entityId: demo.id,
        performedBy: fullName,
        details: JSON.stringify({ email, product, preferredDate }),
      },
    });

    return NextResponse.json({ success: true, demo });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to create demo request' }, { status: 500 });
  }
}
