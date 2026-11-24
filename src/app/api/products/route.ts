import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { priority: 'asc' },
    });
    return NextResponse.json({ products });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch products.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN', 'EDITOR']);
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const product = await prisma.product.create({
      data: {
        slug: String(body.slug).trim().toLowerCase(),
        name: String(body.name).trim(),
        tagline: String(body.tagline).trim(),
        category: String(body.category || 'Prototype').trim(),
        overview: String(body.overview).trim(),
        features: typeof body.features === 'string' ? body.features : JSON.stringify(body.features || []),
        techStack: typeof body.techStack === 'string' ? body.techStack : JSON.stringify(body.techStack || []),
        metrics: typeof body.metrics === 'string' ? body.metrics : JSON.stringify(body.metrics || []),
        status: String(body.status || 'PROTOTYPE'),
        priority: Number(body.priority) || 1,
        isFeatured: Boolean(body.isFeatured),
        demoUrl: body.demoUrl || null,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'PRODUCT_CREATED',
          entity: 'Product',
          entityId: product.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create product.' }, { status: 500 });
  }
}
