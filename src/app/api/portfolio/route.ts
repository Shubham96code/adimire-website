import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { portfolioSchema } from '@/lib/validation';

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { order: 'asc' },
    });
    return NextResponse.json({ projects });
  } catch {
    return NextResponse.json({ error: 'Failed to load portfolio projects.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN', 'EDITOR']);
  if (errorResponse) return errorResponse;

  try {
    const raw = await req.json();
    const parsed = portfolioSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid portfolio project payload.' },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const project = await prisma.project.create({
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
          action: 'PORTFOLIO_CREATED',
          entity: 'Project',
          entityId: project.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, project }, { status: 201 });
  } catch (error) {
    console.error('Portfolio create error:', error);
    return NextResponse.json({ error: 'Failed to create portfolio project.' }, { status: 500 });
  }
}
