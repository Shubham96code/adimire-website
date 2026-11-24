import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  normalizeRole,
  signToken,
} from '@/lib/auth';
import { generateSecureToken, hashToken } from '@/lib/tokens';
import { checkRateLimit } from '@/lib/rate-limit';
import { registerSchema } from '@/lib/validation';

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(req, 'auth_register', 8, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many registration attempts. Try again in ${limit.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const rawBody = await req.json();
    const parsed = registerSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid registration details.' },
        { status: 400 }
      );
    }

    const { name, email, company, phone, password } = parsed.data;

    const existing = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists. Please sign in instead.' },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    // Role is ALWAYS forced to CLIENT on self-registration regardless of request payload
    const createdUser = await prisma.user.create({
      data: {
        name,
        email,
        company: company || null,
        phone: phone || null,
        passwordHash,
        role: 'CLIENT',
        emailVerified: false,
        isActive: true,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        emailVerified: true,
      },
    });

    const rawVerifyToken = generateSecureToken();
    const tokenHash = hashToken(rawVerifyToken);
    await prisma.verificationToken.create({
      data: {
        userId: createdUser.id,
        tokenHash,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });

    // Link any previously submitted guest inquiries with matching email
    await prisma.lead.updateMany({
      where: { email: createdUser.email, userId: null },
      data: { userId: createdUser.id },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'USER_REGISTERED',
          entity: 'User',
          entityId: createdUser.id,
          performedBy: createdUser.email,
          details: JSON.stringify({ role: 'CLIENT' }),
        },
      });
    } catch {
      // Non-blocking audit log
    }

    const sessionToken = await signToken({
      id: createdUser.id,
      email: createdUser.email,
      name: createdUser.name,
      role: normalizeRole(createdUser.role),
    });

    const smtpConfigured = Boolean(process.env.SMTP_HOST);
    const response = NextResponse.json(
      {
        success: true,
        user: createdUser,
        redirectTo: '/dashboard',
        emailSent: smtpConfigured,
        verificationPending: true,
        message: smtpConfigured
          ? 'Account created. Verification link sent to your email.'
          : 'Account created with CLIENT role. Verification token generated; automated email delivery requires SMTP or Supabase Auth configuration.',
        ...(process.env.NODE_ENV !== 'production'
          ? { verificationUrl: `/verify-email?token=${rawVerifyToken}` }
          : {}),
      },
      { status: 201 }
    );

    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: sessionToken,
      ...getAuthCookieOptions(),
    });

    return response;
  } catch (error: unknown) {
    console.error('Register error:', error);
    return NextResponse.json(
      { error: 'Unable to complete registration at this time.' },
      { status: 500 }
    );
  }
}
