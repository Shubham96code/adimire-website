import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { blogPostSchema } from '@/lib/validation';

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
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
    const post = await prisma.blogPost.update({
      where: { id: params.id },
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
          action: 'ARTICLE_UPDATED',
          entity: 'BlogPost',
          entityId: post.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, post });
  } catch {
    return NextResponse.json({ error: 'Failed to update article.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    await prisma.blogPost.delete({ where: { id: params.id } });
    try {
      await prisma.auditLog.create({
        data: {
          action: 'ARTICLE_DELETED',
          entity: 'BlogPost',
          entityId: params.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete article.' }, { status: 500 });
  }
}
