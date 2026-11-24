import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hashToken } from '@/lib/tokens';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawToken = typeof body.token === 'string' ? body.token.trim() : '';

    if (rawToken.length < 16) {
      return NextResponse.json({ error: 'Invalid verification token.' }, { status: 400 });
    }

    const tokenHash = hashToken(rawToken);
    const record = await prisma.verificationToken.findUnique({
      where: { tokenHash },
      include: { user: true },
    });

    if (!record || record.usedAt || record.expiresAt < new Date()) {
      return NextResponse.json(
        { error: 'Verification link is invalid or has expired.' },
        { status: 400 }
      );
    }

    await prisma.$transaction([
      prisma.user.update({
        where: { id: record.userId },
        data: { emailVerified: true, emailVerifiedAt: new Date() },
      }),
      prisma.verificationToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: 'Email address verified successfully.',
    });
  } catch (error) {
    console.error('Verify email error:', error);
    return NextResponse.json({ error: 'Verification failed.' }, { status: 500 });
  }
}
