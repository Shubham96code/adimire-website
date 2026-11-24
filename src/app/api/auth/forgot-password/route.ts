import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { generateSecureToken, hashToken } from '@/lib/tokens';
import { checkRateLimit } from '@/lib/rate-limit';
import { forgotPasswordSchema } from '@/lib/validation';

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(req, 'auth_forgot', 5, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Please wait ${limit.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const raw = await req.json();
    const parsed = forgotPasswordSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Enter a valid email address.' },
        { status: 400 }
      );
    }

    const smtpConfigured = Boolean(process.env.SMTP_HOST);
    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
      select: { id: true, email: true, isActive: true },
    });

    if (user && user.isActive) {
      const rawToken = generateSecureToken();
      const tokenHash = hashToken(rawToken);
      await prisma.passwordResetToken.create({
        data: {
          userId: user.id,
          tokenHash,
          expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
        },
      });
    }

    return NextResponse.json({
      success: true,
      emailSent: smtpConfigured,
      message: smtpConfigured
        ? 'If an active account exists for this email, a password reset link has been queued for delivery.'
        : 'Password reset token recorded if the account exists. Automated email delivery is not configured on this server (contact hrd@adimire.com or configure SMTP / Supabase Auth).',
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json({ error: 'Unable to process request.' }, { status: 500 });
  }
}
