import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

export type Role = 'ADMIN' | 'EDITOR' | 'CLIENT';

export const AUTH_COOKIE_NAME = 'adimire_session_token';
export const LEGACY_AUTH_COOKIE_NAME = 'adimire_admin_token';

function getJwtSecret(): Uint8Array {
  return new TextEncoder().encode(
    process.env.JWT_SECRET || 'adimire-enterprise-2-dev-fallback-key-configure-in-env-2026'
  );
}

export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export function normalizeRole(raw?: string | null): Role {
  if (raw === 'ADMIN' || raw === 'EDITOR' || raw === 'CLIENT') {
    return raw;
  }
  return 'CLIENT';
}

export async function signToken(payload: UserSession): Promise<string> {
  return new SignJWT({
    id: payload.id,
    email: payload.email,
    name: payload.name,
    role: normalizeRole(payload.role),
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getJwtSecret());
}

export async function verifyToken(token: string): Promise<UserSession | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (!payload.id || !payload.email) return null;
    return {
      id: String(payload.id),
      email: String(payload.email),
      name: String(payload.name || ''),
      role: normalizeRole(payload.role as string | undefined),
    };
  } catch {
    return null;
  }
}

export async function getSessionFromCookies(): Promise<UserSession | null> {
  try {
    const cookieStore = cookies();
    const token =
      cookieStore.get(AUTH_COOKIE_NAME)?.value ||
      cookieStore.get(LEGACY_AUTH_COOKIE_NAME)?.value;
    if (!token) return null;
    return await verifyToken(token);
  } catch {
    return null;
  }
}

export async function getSessionFromRequest(req: NextRequest): Promise<UserSession | null> {
  try {
    const token =
      req.cookies.get(AUTH_COOKIE_NAME)?.value ||
      req.cookies.get(LEGACY_AUTH_COOKIE_NAME)?.value;
    if (!token) return null;
    return await verifyToken(token);
  } catch {
    return null;
  }
}

export function getAuthCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  };
}
