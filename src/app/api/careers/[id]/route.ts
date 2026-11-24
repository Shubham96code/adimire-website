import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { careerSchema } from '@/lib/validation';

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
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
    const career = await prisma.careerOpening.update({
      where: { id: params.id },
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
          action: 'CAREER_UPDATED',
          entity: 'CareerOpening',
          entityId: career.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, career });
  } catch {
    return NextResponse.json({ error: 'Failed to update career opening.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    await prisma.careerOpening.delete({ where: { id: params.id } });
    try {
      await prisma.auditLog.create({
        data: {
          action: 'CAREER_DELETED',
          entity: 'CareerOpening',
          entityId: params.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete career opening.' }, { status: 500 });
  }
}
