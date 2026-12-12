import type { NextFunction, Request, Response } from 'express';
import { AUTH_COOKIE_NAME, LEGACY_AUTH_COOKIE_NAME } from './auth';

const PASSWORD_KEYS = new Set([
  'password',
  'confirmPassword',
  'currentPassword',
  'newPassword',
]);

const SCRIPT_TAG_RE = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi;
const JAVASCRIPT_URI_RE = /javascript\s*:/gi;

function sanitizeString(value: string): string {
  return value.replace(SCRIPT_TAG_RE, '').replace(JAVASCRIPT_URI_RE, '');
}

function sanitizeValue(input: unknown, keyName = '', depth = 0): unknown {
  if (depth > 12 || input === null || input === undefined) {
    return input;
  }

  if (typeof input === 'string') {
    if (PASSWORD_KEYS.has(keyName)) {
      return input;
    }
    return sanitizeString(input);
  }

  if (Array.isArray(input)) {
    return input.map((item) => sanitizeValue(item, keyName, depth + 1));
  }

  if (typeof input === 'object' && !(input instanceof Buffer)) {
    const src = input as Record<string, unknown>;
    const clean: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(src)) {
      // Strip MongoDB operator keys ($ne, $gt, etc.) and dotted path keys to prevent NoSQL injection
      if (k.startsWith('$') || k.includes('.') || k === '__proto__' || k === 'constructor') {
        continue;
      }
      clean[k] = sanitizeValue(v, k, depth + 1);
    }
    return clean;
  }

  return input;
}

function sanitizeObjectInPlace(target: unknown): void {
  if (!target || typeof target !== 'object' || Array.isArray(target)) return;
  const obj = target as Record<string, unknown>;
  for (const key of Object.keys(obj)) {
    if (key.startsWith('$') || key.includes('.') || key === '__proto__' || key === 'constructor') {
      delete obj[key];
      continue;
    }
    obj[key] = sanitizeValue(obj[key], key, 1);
  }
}

/**
 * Strips MongoDB operator keys ($ / .) and dangerous script patterns from incoming requests.
 * Express 5 compatible: mutates req.query/req.params keys in-place rather than reassigning getters.
 */
export function sanitizeRequestInput(req: Request, _res: Response, next: NextFunction): void {
  if (req.body && typeof req.body === 'object' && !(req.body instanceof Buffer)) {
    req.body = sanitizeValue(req.body);
  }
  sanitizeObjectInPlace(req.query);
  sanitizeObjectInPlace(req.params);
  next();
}

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function parseOriginHeader(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  try {
    return new URL(raw).origin;
  } catch {
    return null;
  }
}

/**
 * Verifies Origin / Referer on cookie-authenticated mutating API requests in production.
 */
export function verifyCsrfOrigin(allowlist: Set<string>) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (process.env.NODE_ENV !== 'production') {
      return next();
    }
    if (!MUTATING_METHODS.has(req.method.toUpperCase())) {
      return next();
    }

    const hasSessionCookie = Boolean(
      req.cookies?.[AUTH_COOKIE_NAME] || req.cookies?.[LEGACY_AUTH_COOKIE_NAME]
    );
    if (!hasSessionCookie) {
      return next();
    }

    const originHeader = req.get('origin');
    const refererHeader = req.get('referer');
    const requestOrigin = parseOriginHeader(originHeader) || parseOriginHeader(refererHeader);
    const rawHost = req.get('x-forwarded-host') || req.get('host');
    const hostHeader = typeof rawHost === 'string' ? rawHost.split(',')[0].trim() : null;
    const rawProto = req.get('x-forwarded-proto') || req.protocol || 'https';
    const protoHeader = typeof rawProto === 'string' ? rawProto.split(',')[0].trim() : 'https';
    const selfOrigin = hostHeader ? `${protoHeader}://${hostHeader}` : null;

    if (requestOrigin && (allowlist.has(requestOrigin) || (selfOrigin && requestOrigin === selfOrigin))) {
      return next();
    }

    res.status(403).json({ error: 'Forbidden: cross-origin CSRF validation failed.' });
  };
}
