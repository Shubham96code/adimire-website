import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getSessionFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const applications = await prisma.jobApplication.findMany({
      include: { career: true },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ applications });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { careerId, fullName, email, phone, portfolioUrl, resumeText, coverLetter } = body;

    if (!careerId || !fullName || !email || !phone) {
      return NextResponse.json(
        { error: 'Career role, full name, email, and phone number are required.' },
        { status: 400 }
      );
    }

    const application = await prisma.jobApplication.create({
      data: {
        careerId,
        fullName,
        email,
        phone,
        portfolioUrl: portfolioUrl || null,
        resumeText: resumeText || null,
        coverLetter: coverLetter || null,
        status: 'PENDING',
      },
    });

    await prisma.auditLog.create({
      data: {
        action: 'JOB_APPLICATION_SUBMITTED',
        entity: 'JobApplication',
        entityId: application.id,
        performedBy: fullName,
        details: JSON.stringify({ email, careerId }),
      },
    });

    return NextResponse.json({ success: true, application });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
