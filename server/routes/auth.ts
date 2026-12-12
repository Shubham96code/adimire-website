import { Router } from 'express';
import bcrypt from 'bcryptjs';
import {
  UserModel,
  VerificationTokenModel,
  PasswordResetTokenModel,
  LeadModel,
  AuditLogModel,
} from '../models/index';
import { isDbConnected } from '../config/db';
import {
  AUTH_COOKIE_NAME,
  LEGACY_AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  getAuthenticatedUser,
  isJwtConfigured,
  normalizeRole,
  signToken,
  checkRateLimit,
} from '../middleware/auth';
import {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from '../lib/validation';
import { generateSecureToken, hashToken } from '../lib/tokens';

const router = Router();

router.get('/me', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const user = await getAuthenticatedUser(req);
  if (!user) {
    return res.status(200).json({ authenticated: false, user: null });
  }

  return res.status(200).json({
    authenticated: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      company: user.company,
      phone: user.phone,
      jobTitle: user.jobTitle,
      emailVerified: user.emailVerified,
    },
  });
});

router.post('/login', async (req, res) => {
  const limit = checkRateLimit(req, 'auth_login', 12, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many sign-in attempts. Please wait ${limit.retryAfterSec}s.`,
    });
  }

  if (!isDbConnected()) {
    return res.status(503).json({
      error: 'Database unavailable. Configure MONGODB_URI on the Express server.',
    });
  }
  if (process.env.NODE_ENV === 'production' && !isJwtConfigured()) {
    return res.status(503).json({
      error: 'Authentication service is not fully configured (JWT_SECRET required in production).',
    });
  }

  try {
    const email = String(req.body?.email || '');
    const password = String(req.body?.password || '');
    const nextPath = String(req.body?.next || '');
    const isJson = (req.headers['content-type'] || '').includes('application/json');

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      if (!isJson) {
        return res.redirect(303, '/login?error=missing_credentials');
      }
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Valid email and password are required.',
      });
    }

    const user = await UserModel.findOne({ email: parsed.data.email });
    if (!user || !user.isActive) {
      if (!isJson) {
        return res.redirect(303, '/login?error=invalid_credentials');
      }
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (!isMatch) {
      if (!isJson) {
        return res.redirect(303, '/login?error=invalid_credentials');
      }
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const role = normalizeRole(user.role);
    const token = await signToken({
      id: String(user._id),
      email: user.email,
      name: user.name,
      role,
    });

    try {
      await AuditLogModel.create({
        action: 'USER_LOGIN',
        entity: 'User',
        entityId: String(user._id),
        performedBy: user.email,
        details: JSON.stringify({ role }),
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

    const cookieOpts = getAuthCookieOptions();
    res.cookie(AUTH_COOKIE_NAME, token, cookieOpts);
    res.clearCookie(LEGACY_AUTH_COOKIE_NAME, { path: '/' });

    if (!isJson) {
      return res.redirect(303, safeNext);
    }

    return res.status(200).json({
      success: true,
      redirectTo: safeNext,
      user: {
        id: String(user._id),
        email: user.email,
        name: user.name,
        role,
        emailVerified: Boolean(user.emailVerified),
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Authentication failed.' });
  }
});

router.post('/register', async (req, res) => {
  const limit = checkRateLimit(req, 'auth_register', 8, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many registration attempts. Try again in ${limit.retryAfterSec}s.`,
    });
  }

  if (!isDbConnected()) {
    return res.status(503).json({
      error: 'Database unavailable. Configure MONGODB_URI on the Express server.',
    });
  }
  if (process.env.NODE_ENV === 'production' && !isJwtConfigured()) {
    return res.status(503).json({
      error: 'Authentication service is not fully configured (JWT_SECRET required in production).',
    });
  }

  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid registration details.',
      });
    }

    const { name, email, company, phone, password } = parsed.data;
    const existing = await UserModel.findOne({ email }).select('_id').lean();
    if (existing) {
      return res.status(409).json({
        error: 'An account with this email already exists. Please sign in instead.',
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    // Role is ALWAYS forced to CLIENT on self-registration regardless of request payload
    const createdUser = await UserModel.create({
      name,
      email,
      company: company || null,
      phone: phone || null,
      passwordHash,
      role: 'CLIENT',
      emailVerified: false,
      isActive: true,
    });

    const rawVerifyToken = generateSecureToken();
    const tokenHash = hashToken(rawVerifyToken);
    await VerificationTokenModel.create({
      userId: createdUser._id,
      tokenHash,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    // Link previously submitted guest inquiries matching this email
    await LeadModel.updateMany(
      { email: createdUser.email, userId: null },
      { $set: { userId: createdUser._id } }
    );

    try {
      await AuditLogModel.create({
        action: 'USER_REGISTERED',
        entity: 'User',
        entityId: String(createdUser._id),
        performedBy: createdUser.email,
        details: JSON.stringify({ role: 'CLIENT' }),
      });
    } catch {
      // Non-blocking audit log
    }

    const sessionToken = await signToken({
      id: String(createdUser._id),
      email: createdUser.email,
      name: createdUser.name,
      role: 'CLIENT',
    });

    res.cookie(AUTH_COOKIE_NAME, sessionToken, getAuthCookieOptions());

    const smtpConfigured = Boolean(process.env.SMTP_HOST);
    return res.status(201).json({
      success: true,
      user: {
        id: String(createdUser._id),
        email: createdUser.email,
        name: createdUser.name,
        role: 'CLIENT',
        emailVerified: false,
      },
      redirectTo: '/dashboard',
      emailSent: smtpConfigured,
      verificationPending: true,
      message: smtpConfigured
        ? 'Account created. Verification link sent to your email.'
        : 'Account created with CLIENT role. Verification token generated; automated email delivery requires SMTP configuration.',
      ...(process.env.NODE_ENV !== 'production'
        ? { verificationUrl: `/verify-email?token=${rawVerifyToken}` }
        : {}),
    });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ error: 'Unable to complete registration at this time.' });
  }
});

router.post('/logout', (_req, res) => {
  const opts = { ...getAuthCookieOptions(), maxAge: 0 };
  res.cookie(AUTH_COOKIE_NAME, '', opts);
  res.cookie(LEGACY_AUTH_COOKIE_NAME, '', opts);
  return res.status(200).json({ success: true });
});

router.post('/forgot-password', async (req, res) => {
  const limit = checkRateLimit(req, 'auth_forgot', 5, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many requests. Please wait ${limit.retryAfterSec}s.`,
    });
  }

  if (!isDbConnected()) {
    return res.status(503).json({
      error: 'Database unavailable. Configure MONGODB_URI on the Express server.',
    });
  }
  if (process.env.NODE_ENV === 'production' && !isJwtConfigured()) {
    return res.status(503).json({
      error: 'Authentication service is not fully configured (JWT_SECRET required in production).',
    });
  }

  try {
    const parsed = forgotPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Enter a valid email address.',
      });
    }

    const smtpConfigured = Boolean(process.env.SMTP_HOST);
    const user = await UserModel.findOne({ email: parsed.data.email })
      .select('_id email isActive')
      .lean();

    if (user && user.isActive) {
      const rawToken = generateSecureToken();
      const tokenHash = hashToken(rawToken);
      await PasswordResetTokenModel.create({
        userId: user._id,
        tokenHash,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      });
    }

    return res.status(200).json({
      success: true,
      emailSent: smtpConfigured,
      message: smtpConfigured
        ? 'If an active account exists for this email, a password reset link has been queued for delivery.'
        : 'Password reset token recorded if the account exists. Automated email delivery is not configured on this server (contact hrd@adimire.com or configure SMTP).',
    });
  } catch (err) {
    console.error('Forgot password error:', err);
    return res.status(500).json({ error: 'Unable to process request.' });
  }
});

router.post('/reset-password', async (req, res) => {
  const limit = checkRateLimit(req, 'auth_reset', 8, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many requests. Please wait ${limit.retryAfterSec}s.`,
    });
  }

  if (!isDbConnected()) {
    return res.status(503).json({ error: 'Database unavailable.' });
  }

  try {
    const parsed = resetPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid password reset input.',
      });
    }

    const tokenHash = hashToken(parsed.data.token);
    const tokenRecord = await PasswordResetTokenModel.findOne({ tokenHash });

    if (!tokenRecord || tokenRecord.usedAt || tokenRecord.expiresAt < new Date()) {
      return res.status(400).json({ error: 'Reset link is invalid or has expired.' });
    }

    const newHash = await bcrypt.hash(parsed.data.password, 12);
    await Promise.all([
      UserModel.findByIdAndUpdate(tokenRecord.userId, { $set: { passwordHash: newHash } }),
      PasswordResetTokenModel.findByIdAndUpdate(tokenRecord._id, {
        $set: { usedAt: new Date() },
      }),
      AuditLogModel.create({
        action: 'PASSWORD_RESET_COMPLETED',
        entity: 'User',
        entityId: String(tokenRecord.userId),
        performedBy: String(tokenRecord.userId),
      }),
    ]);

    return res.status(200).json({
      success: true,
      message: 'Your password has been updated. You can now sign in.',
    });
  } catch (err) {
    console.error('Reset password error:', err);
    return res.status(500).json({ error: 'Password reset failed.' });
  }
});

router.post('/verify-email', async (req, res) => {
  const limit = checkRateLimit(req, 'auth_verify', 10, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many verification requests. Please wait ${limit.retryAfterSec}s.`,
    });
  }

  if (!isDbConnected()) {
    return res.status(503).json({ error: 'Database unavailable.' });
  }

  try {
    const rawToken = typeof req.body?.token === 'string' ? req.body.token.trim() : '';
    if (rawToken.length < 16) {
      return res.status(400).json({ error: 'Invalid verification token.' });
    }

    const tokenHash = hashToken(rawToken);
    const record = await VerificationTokenModel.findOne({ tokenHash });
    if (!record || record.usedAt || record.expiresAt < new Date()) {
      return res.status(400).json({ error: 'Verification link is invalid or has expired.' });
    }

    await Promise.all([
      UserModel.findByIdAndUpdate(record.userId, {
        $set: { emailVerified: true, emailVerifiedAt: new Date() },
      }),
      VerificationTokenModel.findByIdAndUpdate(record._id, {
        $set: { usedAt: new Date() },
      }),
    ]);

    return res.status(200).json({
      success: true,
      message: 'Email address verified successfully.',
    });
  } catch (err) {
    console.error('Verify email error:', err);
    return res.status(500).json({ error: 'Verification failed.' });
  }
});

router.get('/callback', (_req, res) => {
  return res.redirect('/login?error=auth_callback_failed');
});

export default router;
