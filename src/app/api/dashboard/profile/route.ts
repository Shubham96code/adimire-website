import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { profileUpdateSchema } from '@/lib/validation';

export async function GET(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req);
  if (errorResponse) return errorResponse;

  return NextResponse.json({
    profile: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      phone: user.phone,
      company: user.company,
      jobTitle: user.jobTitle,
      bio: user.bio,
      emailVerified: user.emailVerified,
    },
  });
}

export async function PATCH(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req);
  if (errorResponse) return errorResponse;

  try {
    const raw = await req.json();

    // Explicitly block self-escalation or role tampering on client profile endpoint
    if ('role' in raw && raw.role !== user.role) {
      return NextResponse.json(
        { error: 'Forbidden: users cannot modify their own role.' },
        { status: 403 }
      );
    }

    const parsed = profileUpdateSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid profile update input.' },
        { status: 400 }
      );
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        name: parsed.data.name,
        phone: parsed.data.phone ?? null,
        company: parsed.data.company ?? null,
        jobTitle: parsed.data.jobTitle ?? null,
        bio: parsed.data.bio ?? null,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        phone: true,
        company: true,
        jobTitle: true,
        bio: true,
        emailVerified: true,
      },
    });

    return NextResponse.json({ success: true, profile: updated });
  } catch {
    return NextResponse.json({ error: 'Unable to update profile.' }, { status: 500 });
  }
}
