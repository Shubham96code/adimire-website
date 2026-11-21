import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getSessionFromRequest } from '@/lib/auth';

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { priority: 'asc' },
    });
    return NextResponse.json({ products });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const product = await prisma.product.create({
      data: {
        slug: body.slug,
        name: body.name,
        tagline: body.tagline,
        category: body.category || 'PropTech',
        overview: body.overview,
        features: typeof body.features === 'string' ? body.features : JSON.stringify(body.features || []),
        techStack: typeof body.techStack === 'string' ? body.techStack : JSON.stringify(body.techStack || []),
        metrics: typeof body.metrics === 'string' ? body.metrics : JSON.stringify(body.metrics || []),
        status: body.status || 'ACTIVE',
        priority: Number(body.priority) || 1,
        isFeatured: body.isFeatured ?? false,
        demoUrl: body.demoUrl || null,
      },
    });

    return NextResponse.json({ success: true, product });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
