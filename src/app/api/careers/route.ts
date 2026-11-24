import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthenticatedUser, requireApiRole } from '@/lib/rbac';
import { careerSchema } from '@/lib/validation';

export async function GET(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser(req);
    const isAdmin = user && user.role === 'ADMIN';

    const careers = await prisma.careerOpening.findMany({
      where: isAdmin ? undefined : { isActive: true },
      include: isAdmin
        ? { _count: { select: { applications: true } } }
        : undefined,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ careers });
  } catch {
    return NextResponse.json({ error: 'Failed to load career openings.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const raw = await req.json();
    const parsed = careerSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid career payload.' },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const career = await prisma.careerOpening.create({
      data: {
        slug: d.slug,
        title: d.title,
        department: d.department,
        location: d.location,
        type: d.type,
        experience: d.experience,
        description: d.description,
        requirements: JSON.stringify(d.requirements),
        responsibilities: JSON.stringify(d.responsibilities),
        perks: JSON.stringify(d.perks),
        isActive: d.isActive,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'CAREER_CREATED',
          entity: 'CareerOpening',
          entityId: career.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, career }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create career opening.' }, { status: 500 });
  }
}
