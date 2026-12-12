import { Router } from 'express';
import { TestimonialModel, AuditLogModel } from '../models/index';
import { isDbConnected } from '../config/db';
import {
  getAuthenticatedUser,
  requireRole,
  checkRateLimit,
  type AuthedRequest,
} from '../middleware/auth';
import { testimonialSchema } from '../lib/validation';

const router = Router();

router.get('/', async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({ testimonials: [] });
    }
    const user = await getAuthenticatedUser(req);
    const canViewDrafts = user && (user.role === 'ADMIN' || user.role === 'EDITOR');
    const testimonials = await TestimonialModel.find(
      canViewDrafts ? {} : { isPublished: true }
    ).sort({ order: 1, createdAt: -1 });
    return res.status(200).json({ testimonials });
  } catch {
    return res.status(500).json({ error: 'Failed to load testimonials.' });
  }
});

router.post('/', requireRole(['ADMIN', 'EDITOR']), async (req: AuthedRequest, res) => {
  const limit = checkRateLimit(req, 'admin_testimonial_write', 25, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({ error: `Rate limit exceeded. Wait ${limit.retryAfterSec}s.` });
  }
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });

  try {
    const parsed = testimonialSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid testimonial input.',
      });
    }

    const d = parsed.data;
    const testimonial = await TestimonialModel.create({
      authorName: d.authorName,
      authorRole: d.authorRole,
      company: d.company,
      quote: d.quote,
      rating: d.rating,
      avatarUrl: d.avatarUrl || null,
      isPublished: d.isPublished,
      order: d.order,
    });

    try {
      await AuditLogModel.create({
        action: 'TESTIMONIAL_CREATED',
        entity: 'Testimonial',
        entityId: String(testimonial._id),
        performedBy: req.authUser!.email,
      });
    } catch {
      // Non-blocking audit log
    }

    return res.status(201).json({ success: true, testimonial });
  } catch {
    return res.status(500).json({ error: 'Failed to create testimonial.' });
  }
});

router.put('/:id', requireRole(['ADMIN', 'EDITOR']), async (req: AuthedRequest, res) => {
  const limit = checkRateLimit(req, 'admin_testimonial_write', 25, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({ error: `Rate limit exceeded. Wait ${limit.retryAfterSec}s.` });
  }
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });

  try {
    const parsed = testimonialSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid testimonial payload.',
      });
    }

    const d = parsed.data;
    const updated = await TestimonialModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          authorName: d.authorName,
          authorRole: d.authorRole,
          company: d.company,
          quote: d.quote,
          rating: d.rating,
          avatarUrl: d.avatarUrl || null,
          isPublished: d.isPublished,
          order: d.order,
        },
      },
      { returnDocument: 'after' }
    );
    if (!updated) return res.status(404).json({ error: 'Testimonial not found.' });

    try {
      await AuditLogModel.create({
        action: 'TESTIMONIAL_UPDATED',
        entity: 'Testimonial',
        entityId: String(updated._id),
        performedBy: req.authUser!.email,
      });
    } catch {
      // Non-blocking audit log
    }

    return res.status(200).json({ success: true, testimonial: updated });
  } catch {
    return res.status(500).json({ error: 'Failed to update testimonial.' });
  }
});

router.delete('/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const deleted = await TestimonialModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Testimonial not found.' });

    try {
      await AuditLogModel.create({
        action: 'TESTIMONIAL_DELETED',
        entity: 'Testimonial',
        entityId: req.params.id,
        performedBy: req.authUser!.email,
      });
    } catch {
      // Non-blocking audit log
    }

    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: 'Failed to delete testimonial.' });
  }
});

export default router;
