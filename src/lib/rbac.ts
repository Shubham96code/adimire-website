import { NextRequest, NextResponse } from 'next/server';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import {
  getSessionFromCookies,
  getSessionFromRequest,
  normalizeRole,
  Role,
} from '@/lib/auth';

export interface AuthenticatedUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  phone: string | null;
  company: string | null;
  jobTitle: string | null;
  bio: string | null;
  emailVerified: boolean;
  isActive: boolean;
  createdAt: Date;
}

const USER_SELECT = {
  id: true,
  email: true,
  name: true,
  role: true,
  phone: true,
  company: true,
  jobTitle: true,
  bio: true,
  emailVerified: true,
  isActive: true,
  createdAt: true,
};

/**
 * Resolves the verified current user directly from the database so disabled accounts
 * or stale role claims cannot bypass server-side authorization.
 */
export async function getAuthenticatedUser(
  req?: NextRequest
): Promise<AuthenticatedUser | null> {
  const session = req
    ? await getSessionFromRequest(req)
    : await getSessionFromCookies();

  if (!session) return null;

  try {
    const dbUser = await prisma.user.findUnique({
      where: { id: session.id },
      select: USER_SELECT,
    });

    if (!dbUser || !dbUser.isActive) {
      return null;
    }

    return {
      ...dbUser,
      role: normalizeRole(dbUser.role),
    };
  } catch {
    return null;
  }
}

/** Server Component helper — redirects to /login when unauthenticated */
export async function requireAuthPage(nextPath = '/dashboard'): Promise<AuthenticatedUser> {
  const user = await getAuthenticatedUser();
  if (!user) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }
  return user;
}

/** Server Component helper — redirects unauthorized roles safely */
export async function requireRolePage(
  allowedRoles: Role[],
  currentPath = '/admin'
): Promise<AuthenticatedUser> {
  const user = await requireAuthPage(currentPath);
  if (!allowedRoles.includes(user.role)) {
    if (user.role === 'CLIENT') {
      redirect('/dashboard?error=forbidden');
    }
    redirect('/admin?error=admin_only');
  }
  return user;
}

/** API Route helper — returns typed 401/403 NextResponse when access is denied */
export async function requireApiRole(
  req: NextRequest,
  allowedRoles?: Role[]
): Promise<
  | { user: AuthenticatedUser; errorResponse: null }
  | { user: null; errorResponse: NextResponse }
> {
  const user = await getAuthenticatedUser(req);
  if (!user) {
    return {
      user: null,
      errorResponse: NextResponse.json(
        { error: 'Authentication required. Please sign in.' },
        { status: 401 }
      ),
    };
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return {
      user: null,
      errorResponse: NextResponse.json(
        { error: 'Forbidden: insufficient permissions for this action.' },
        { status: 403 }
      ),
    };
  }

  return { user, errorResponse: null };
}

export function canManageUsers(role: Role): boolean {
  return role === 'ADMIN';
}

export function canManageContent(role: Role): boolean {
  return role === 'ADMIN' || role === 'EDITOR';
}

export function canManageInquiries(role: Role): boolean {
  return role === 'ADMIN';
}

export function canManageSettings(role: Role): boolean {
  return role === 'ADMIN';
}
