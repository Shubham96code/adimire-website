import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';
import {
  AUTH_COOKIE_NAME,
  LEGACY_AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  normalizeRole,
  signToken,
} from '@/lib/auth';
import { checkRateLimit } from '@/lib/rate-limit';
import { loginSchema } from '@/lib/validation';

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(req, 'auth_login', 12, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many sign-in attempts. Please wait ${limit.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const contentType = req.headers.get('content-type') || '';
    let email = '';
    let password = '';
    let nextPath = '';

    if (contentType.includes('application/json')) {
      const raw = await req.json();
      email = String(raw.email || '');
      password = String(raw.password || '');
      nextPath = String(raw.next || '');
    } else {
      const formData = await req.formData();
      email = String(formData.get('email') || '');
      password = String(formData.get('password') || '');
      nextPath = String(formData.get('next') || '');
    }

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      if (!contentType.includes('application/json')) {
        return NextResponse.redirect(new URL('/login?error=missing_credentials', req.url), 303);
      }
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Valid email and password are required.' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
    });

    if (!user || !user.isActive) {
      if (!contentType.includes('application/json')) {
        return NextResponse.redirect(new URL('/login?error=invalid_credentials', req.url), 303);
      }
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (!isMatch) {
      if (!contentType.includes('application/json')) {
        return NextResponse.redirect(new URL('/login?error=invalid_credentials', req.url), 303);
      }
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const role = normalizeRole(user.role);
    const token = await signToken({
      id: user.id,
      email: user.email,
      name: user.name,
      role,
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'USER_LOGIN',
          entity: 'User',
          entityId: user.id,
          performedBy: user.email,
          details: JSON.stringify({ role }),
        },
      });
    } catch {
      // Non-blocking audit log write
    }

    const defaultDest = role === 'CLIENT' ? '/dashboard' : '/admin';
    const safeNext =
      nextPath.startsWith('/') && !nextPath.startsWith('//')
        ? role === 'CLIENT' && nextPath.startsWith('/admin')
          ? '/dashboard'
          : nextPath
        : defaultDest;

    if (!contentType.includes('application/json')) {
      const redirectRes = NextResponse.redirect(new URL(safeNext, req.url), 303);
      redirectRes.cookies.set({
        name: AUTH_COOKIE_NAME,
        value: token,
        ...getAuthCookieOptions(),
      });
      redirectRes.cookies.set({
        name: LEGACY_AUTH_COOKIE_NAME,
        value: '',
        path: '/',
        maxAge: 0,
      });
      return redirectRes;
    }

    const response = NextResponse.json({
      success: true,
      redirectTo: safeNext,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role,
        emailVerified: user.emailVerified,
      },
    });

    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: token,
      ...getAuthCookieOptions(),
    });
    response.cookies.set({
      name: LEGACY_AUTH_COOKIE_NAME,
      value: '',
      path: '/',
      maxAge: 0,
    });

    return response;
  } catch (error: unknown) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Authentication failed.' }, { status: 500 });
  }
}
