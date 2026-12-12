import { Router } from 'express';
import { DemoRequestModel, AuditLogModel } from '../models/index';
import { isDbConnected } from '../config/db';
import { requireRole, checkRateLimit } from '../middleware/auth';
import { demoRequestSchema, demoPatchSchema } from '../lib/validation';

const router = Router();

router.get('/', requireRole(['ADMIN']), async (_req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const demos = await DemoRequestModel.find().sort({ createdAt: -1 });
    return res.status(200).json({ demos });
  } catch {
    return res.status(500).json({ error: 'Failed to fetch demo requests.' });
  }
});

router.post('/', async (req, res) => {
  const limit = checkRateLimit(req, 'public_demo', 6, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({ error: `Too many requests. Wait ${limit.retryAfterSec}s.` });
  }

  if (!isDbConnected()) {
    return res.status(503).json({
      error: 'Database unavailable. Configure MONGODB_URI on the Express server.',
    });
  }

  try {
    const raw = req.body || {};
    if (raw.website_hp && String(raw.website_hp).trim().length > 0) {
      return res.status(400).json({ error: 'Spam detected.' });
    }

    const parsed = demoRequestSchema.safeParse(raw);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid demo request fields.',
      });
    }

    const d = parsed.data;
    const demo = await DemoRequestModel.create({
      fullName: d.fullName,
      email: d.email,
      phone: d.phone,
      company: d.company || null,
      product: d.product,
      teamSize: d.teamSize || null,
      preferredDate: d.preferredDate || null,
      message: d.message || null,
      status: 'PENDING',
    });

    try {
      await AuditLogModel.create({
        action: 'DEMO_REQUESTED',
        entity: 'DemoRequest',
        entityId: String(demo._id),
        performedBy: d.email,
        details: JSON.stringify({ product: d.product }),
      });
    } catch {
      // ignore
    }

    return res.status(201).json({ success: true, demo });
  } catch {
    return res.status(500).json({ error: 'Failed to register demo request.' });
  }
});

router.patch('/:id', requireRole(['ADMIN']), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const parsed = demoPatchSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid demo update payload.',
      });
    }

    const { status, notes } = parsed.data;
    const updated = await DemoRequestModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...(status !== undefined && { status }),
          ...(notes !== undefined && { notes }),
        },
      },
      { returnDocument: 'after' }
    );
    if (!updated) return res.status(404).json({ error: 'Demo request not found.' });
    return res.status(200).json({ success: true, demo: updated });
  } catch {
    return res.status(500).json({ error: 'Failed to update demo request.' });
  }
});

router.delete('/:id', requireRole(['ADMIN']), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    await DemoRequestModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: 'Demo request removed.' });
  } catch {
    return res.status(500).json({ error: 'Failed to delete demo request.' });
  }
});

export default router;
