import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { signToken, AUTH_COOKIE_NAME } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    let email = '';
    let password = '';

    const contentType = req.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const body = await req.json();
      email = body.email;
      password = body.password;
    } else {
      const formData = await req.formData();
      email = (formData.get('email') as string) || '';
      password = (formData.get('password') as string) || '';
    }

    if (!email || !password) {
      if (!contentType.includes('application/json')) {
        return NextResponse.redirect(new URL('/admin/login?error=missing_credentials', req.url));
      }
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!user) {
      if (!contentType.includes('application/json')) {
        return NextResponse.redirect(new URL('/admin/login?error=invalid_credentials', req.url));
      }
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      if (!contentType.includes('application/json')) {
        return NextResponse.redirect(new URL('/admin/login?error=invalid_credentials', req.url));
      }
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    // Sign JWT token
    const token = await signToken({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    // Record login audit (non-blocking)
    try {
      await prisma.auditLog.create({
        data: {
          action: 'ADMIN_LOGIN',
          entity: 'User',
          entityId: user.id,
          performedBy: user.name,
          details: JSON.stringify({ email: user.email }),
        },
      });
    } catch (auditErr) {
      console.warn('Audit log write skipped:', auditErr);
    }

    // If native HTML form POST submission, redirect to /admin with cookie
    if (!contentType.includes('application/json')) {
      const redirectRes = NextResponse.redirect(new URL('/admin', req.url), 303);
      redirectRes.cookies.set({
        name: AUTH_COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });
      return redirectRes;
    }

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

    // Set secure HTTP-only cookie
    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Login failed' }, { status: 500 });
  }
}
