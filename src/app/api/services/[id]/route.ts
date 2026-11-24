import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN', 'EDITOR']);
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const updated = await prisma.service.update({
      where: { id: params.id },
      data: {
        title: body.title,
        slug: body.slug,
        tagline: body.tagline ?? undefined,
        category: body.category,
        shortDesc: body.shortDesc,
        fullDesc: body.fullDesc,
        icon: body.icon,
        pricingGuide: body.pricingGuide,
        isFeatured: Boolean(body.isFeatured),
        order: Number(body.order) || 0,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'SERVICE_UPDATED',
          entity: 'Service',
          entityId: updated.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, service: updated });
  } catch {
    return NextResponse.json({ error: 'Failed to update service.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    await prisma.service.delete({ where: { id: params.id } });
    try {
      await prisma.auditLog.create({
        data: {
          action: 'SERVICE_DELETED',
          entity: 'Service',
          entityId: params.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }
    return NextResponse.json({ success: true, message: 'Service deleted.' });
  } catch {
    return NextResponse.json({ error: 'Failed to delete service.' }, { status: 500 });
  }
}
