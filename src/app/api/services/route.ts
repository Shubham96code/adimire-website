import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getSessionFromRequest } from '@/lib/auth';

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      orderBy: { order: 'asc' },
    });
    return NextResponse.json({ services });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const service = await prisma.service.create({
      data: {
        slug: body.slug,
        title: body.title,
        category: body.category || 'Core Engineering',
        shortDesc: body.shortDesc,
        fullDesc: body.fullDesc,
        icon: body.icon || 'Sparkles',
        features: typeof body.features === 'string' ? body.features : JSON.stringify(body.features || []),
        deliverables: typeof body.deliverables === 'string' ? body.deliverables : JSON.stringify(body.deliverables || []),
        pricingGuide: body.pricingGuide || null,
        isFeatured: body.isFeatured ?? false,
        order: Number(body.order) || 0,
      },
    });

    return NextResponse.json({ success: true, service });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
