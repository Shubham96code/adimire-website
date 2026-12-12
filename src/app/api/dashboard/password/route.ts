import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { checkRateLimit } from '@/lib/rate-limit';
import { changePasswordSchema } from '@/lib/validation';

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(req, 'dashboard_password', 5, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many password attempts. Wait ${limit.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  const { user, errorResponse } = await requireApiRole(req);
  if (errorResponse) return errorResponse;

  try {
    const raw = await req.json();
    const parsed = changePasswordSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid password input.' },
        { status: 400 }
      );
    }

    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: { id: true, passwordHash: true },
    });
    if (!dbUser) {
      return NextResponse.json({ error: 'Account not found.' }, { status: 404 });
    }

    const currentMatches = await bcrypt.compare(
      parsed.data.currentPassword,
      dbUser.passwordHash
    );
    if (!currentMatches) {
      return NextResponse.json(
        { error: 'Current password is incorrect.' },
        { status: 400 }
      );
    }

    const newHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await prisma.$transaction([
      prisma.user.update({
        where: { id: user.id },
        data: { passwordHash: newHash },
      }),
      prisma.auditLog.create({
        data: {
          action: 'PASSWORD_CHANGED',
          entity: 'User',
          entityId: user.id,
          performedBy: user.email,
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: 'Your password has been updated securely.',
    });
  } catch (error) {
    console.error('Change password error:', error);
    return NextResponse.json(
      { error: 'Unable to update password right now.' },
      { status: 500 }
    );
  }
}
