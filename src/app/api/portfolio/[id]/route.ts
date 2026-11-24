import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { portfolioSchema } from '@/lib/validation';

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN', 'EDITOR']);
  if (errorResponse) return errorResponse;

  try {
    const raw = await req.json();
    const parsed = portfolioSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid portfolio update data.' },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const project = await prisma.project.update({
      where: { id: params.id },
      data: {
        slug: data.slug,
        title: data.title,
        clientName: data.clientName,
        projectType: data.projectType,
        status: data.status,
        category: data.category,
        industry: data.industry,
        description: data.description,
        challenge: data.challenge,
        solution: data.solution,
        results: JSON.stringify(data.results),
        techStack: JSON.stringify(data.techStack),
        screenshots: JSON.stringify(data.screenshots),
        liveUrl: data.liveUrl || null,
        isFeatured: data.isFeatured,
        order: data.order,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'PORTFOLIO_UPDATED',
          entity: 'Project',
          entityId: project.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, project });
  } catch {
    return NextResponse.json({ error: 'Failed to update portfolio project.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    await prisma.project.delete({ where: { id: params.id } });
    try {
      await prisma.auditLog.create({
        data: {
          action: 'PORTFOLIO_DELETED',
          entity: 'Project',
          entityId: params.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete portfolio project.' }, { status: 500 });
  }
}
