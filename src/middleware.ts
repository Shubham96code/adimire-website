import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromRequest } from '@/lib/auth';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = await getSessionFromRequest(req);

  // Protect Client Dashboard
  if (pathname.startsWith('/dashboard')) {
    if (!session) {
      const loginUrl = new URL('/login', req.url);
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // Protect Admin & Editor Console
  if (pathname.startsWith('/admin')) {
    if (pathname === '/admin/login') {
      if (session) {
        return NextResponse.redirect(
          new URL(session.role === 'CLIENT' ? '/dashboard' : '/admin', req.url)
        );
      }
      return NextResponse.redirect(new URL('/login?next=/admin', req.url));
    }

    if (!session) {
      const loginUrl = new URL('/login', req.url);
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }

    if (session.role === 'CLIENT') {
      return NextResponse.redirect(new URL('/dashboard?error=forbidden', req.url));
    }

    // Admin-only routes blocked for EDITOR
    const adminOnlyPrefixes = [
      '/admin/users',
      '/admin/inquiries',
      '/admin/leads',
      '/admin/demos',
      '/admin/careers',
      '/admin/applications',
      '/admin/support',
      '/admin/settings',
    ];

    if (
      adminOnlyPrefixes.some((prefix) => pathname.startsWith(prefix)) &&
      session.role !== 'ADMIN'
    ) {
      return NextResponse.redirect(new URL('/admin?error=admin_only', req.url));
    }

    return NextResponse.next();
  }

  // Redirect already signed-in users away from /login and /register
  if (pathname === '/login' || pathname === '/register') {
    if (session) {
      return NextResponse.redirect(
        new URL(session.role === 'CLIENT' ? '/dashboard' : '/admin', req.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*', '/login', '/register'],
};
