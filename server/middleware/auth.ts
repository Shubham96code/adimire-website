import { SignJWT, jwtVerify } from 'jose';
import type { CookieOptions, NextFunction, Request, Response } from 'express';
import { UserModel } from '../models/index';
import { isDbConnected } from '../config/db';

export type Role = 'ADMIN' | 'EDITOR' | 'CLIENT';

export const AUTH_COOKIE_NAME = 'adimire_session_token';
export const LEGACY_AUTH_COOKIE_NAME = 'adimire_admin_token';

export function isJwtConfigured(): boolean {
  return Boolean(process.env.JWT_SECRET && process.env.JWT_SECRET.trim().length >= 32);
}

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET?.trim();
  if (secret && secret.length >= 32) {
    return new TextEncoder().encode(secret);
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET (min 32 characters) must be configured in production.');
  }
  return new TextEncoder().encode('adimire-local-dev-only-jwt-secret-key-2026-min32');
}

export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: Role;
}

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

export function getAuthCookieOptions(): CookieOptions {
  const isProd = process.env.NODE_ENV === 'production';
  const crossSite = isProd && Boolean(process.env.CORS_ORIGIN);
  return {
    httpOnly: true,
    secure: isProd || crossSite,
    sameSite: crossSite ? 'none' : 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7 * 1000,
  };
}

export async function getAuthenticatedUser(req: Request): Promise<AuthenticatedUser | null> {
  const token =
    req.cookies?.[AUTH_COOKIE_NAME] ||
    req.cookies?.[LEGACY_AUTH_COOKIE_NAME] ||
    (req.headers.authorization?.startsWith('Bearer ')
      ? req.headers.authorization.slice(7).trim()
      : '');

  if (!token || !isDbConnected()) return null;

  const session = await verifyToken(token);
  if (!session) return null;

  try {
    const dbUser = await UserModel.findById(session.id)
      .select('email name role phone company jobTitle bio emailVerified isActive createdAt')
      .lean();

    if (!dbUser || !dbUser.isActive) {
      return null;
    }

    return {
      id: String(dbUser._id),
      email: dbUser.email,
      name: dbUser.name,
      role: normalizeRole(dbUser.role),
      phone: dbUser.phone || null,
      company: dbUser.company || null,
      jobTitle: dbUser.jobTitle || null,
      bio: dbUser.bio || null,
      emailVerified: Boolean(dbUser.emailVerified),
      isActive: Boolean(dbUser.isActive),
      createdAt: new Date(dbUser.createdAt),
    };
  } catch {
    return null;
  }
}

export interface AuthedRequest extends Request {
  authUser?: AuthenticatedUser;
}

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  getAuthenticatedUser(req)
    .then((user) => {
      if (!user) {
        return res.status(401).json({ error: 'Authentication required. Please sign in.' });
      }
      req.authUser = user;
      return next();
    })
    .catch(() => res.status(401).json({ error: 'Authentication required. Please sign in.' }));
}

export function requireRole(allowedRoles: Role[]) {
  return (req: AuthedRequest, res: Response, next: NextFunction) => {
    getAuthenticatedUser(req)
      .then((user) => {
        if (!user) {
          return res.status(401).json({ error: 'Authentication required. Please sign in.' });
        }
        if (!allowedRoles.includes(user.role)) {
          return res
            .status(403)
            .json({ error: 'Forbidden: insufficient permissions for this action.' });
        }
        req.authUser = user;
        return next();
      })
      .catch(() => res.status(401).json({ error: 'Authentication required. Please sign in.' }));
  };
}

// In-memory sliding-window rate limiter matching the previous Next.js route limiter
interface RateLimitBucket {
  timestamps: number[];
}

const rateStore = new Map<string, RateLimitBucket>();

export function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.length > 0) {
    return realIp.trim();
  }
  return req.ip || '127.0.0.1';
}

export function checkRateLimit(
  req: Request,
  scope: string,
  maxRequests = 10,
  windowMs = 60_000
): { allowed: boolean; retryAfterSec: number } {
  const ip = getClientIp(req);
  const key = `${scope}:${ip}`;
  const now = Date.now();
  const cutoff = now - windowMs;

  const existing = rateStore.get(key) || { timestamps: [] };
  existing.timestamps = existing.timestamps.filter((ts) => ts > cutoff);

  if (existing.timestamps.length >= maxRequests) {
    const oldest = existing.timestamps[0];
    const retryAfterMs = Math.max(1000, oldest + windowMs - now);
    rateStore.set(key, existing);
    return { allowed: false, retryAfterSec: Math.ceil(retryAfterMs / 1000) };
  }

  existing.timestamps.push(now);
  rateStore.set(key, existing);

  if (rateStore.size > 2000) {
    rateStore.forEach((bucket, bucketKey) => {
      const fresh = bucket.timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) rateStore.delete(bucketKey);
    });
  }

  return { allowed: true, retryAfterSec: 0 };
}
