import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      orderBy: { order: 'asc' },
    });
    return NextResponse.json({ services });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch services.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN', 'EDITOR']);
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    if (!body.slug || !body.title || !body.shortDesc || !body.fullDesc) {
      return NextResponse.json({ error: 'Slug, title, and descriptions are required.' }, { status: 400 });
    }

    const service = await prisma.service.create({
      data: {
        slug: String(body.slug).trim().toLowerCase(),
        title: String(body.title).trim(),
        tagline: body.tagline ? String(body.tagline).trim() : null,
        category: String(body.category || 'Core Engineering').trim(),
        shortDesc: String(body.shortDesc).trim(),
        fullDesc: String(body.fullDesc).trim(),
        icon: String(body.icon || 'Sparkles').trim(),
        layoutVariant: String(body.layoutVariant || 'standard'),
        features: typeof body.features === 'string' ? body.features : JSON.stringify(body.features || []),
        deliverables: typeof body.deliverables === 'string' ? body.deliverables : JSON.stringify(body.deliverables || []),
        pricingGuide: body.pricingGuide || null,
        isFeatured: Boolean(body.isFeatured),
        order: Number(body.order) || 0,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'SERVICE_CREATED',
          entity: 'Service',
          entityId: service.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, service }, { status: 201 });
  } catch (error) {
    console.error('Create service error:', error);
    return NextResponse.json({ error: 'Failed to create service.' }, { status: 500 });
  }
}
