import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthenticatedUser, requireApiRole } from '@/lib/rbac';
import { blogPostSchema } from '@/lib/validation';

export async function GET(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser(req);
    const canViewDrafts = user && (user.role === 'ADMIN' || user.role === 'EDITOR');

    const posts = await prisma.blogPost.findMany({
      where: canViewDrafts ? undefined : { isPublished: true },
      orderBy: { publishedAt: 'desc' },
    });

    return NextResponse.json({ posts });
  } catch {
    return NextResponse.json({ error: 'Failed to load blog posts.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN', 'EDITOR']);
  if (errorResponse) return errorResponse;

  try {
    const raw = await req.json();
    const parsed = blogPostSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid article input.' },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const post = await prisma.blogPost.create({
      data: {
        slug: d.slug,
        title: d.title,
        excerpt: d.excerpt,
        content: d.content,
        coverImage: d.coverImage || '/images/cloud-technology.webp',
        author: d.author,
        readTime: d.readTime,
        category: d.category,
        tags: JSON.stringify(d.tags),
        isPublished: d.isPublished,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'ARTICLE_CREATED',
          entity: 'BlogPost',
          entityId: post.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, post }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create article.' }, { status: 500 });
  }
}
