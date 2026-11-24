import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN', 'EDITOR']);
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const updated = await prisma.product.update({
      where: { id: params.id },
      data: {
        name: body.name,
        slug: body.slug,
        tagline: body.tagline,
        category: body.category,
        overview: body.overview,
        status: body.status,
        priority: Number(body.priority) || 1,
        isFeatured: Boolean(body.isFeatured),
        demoUrl: body.demoUrl,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'PRODUCT_UPDATED',
          entity: 'Product',
          entityId: updated.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, product: updated });
  } catch {
    return NextResponse.json({ error: 'Failed to update product.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    await prisma.product.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true, message: 'Product deleted.' });
  } catch {
    return NextResponse.json({ error: 'Failed to delete product.' }, { status: 500 });
  }
}
