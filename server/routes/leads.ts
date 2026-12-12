import { Router } from 'express';
import { LeadModel, UserModel, AuditLogModel } from '../models/index';
import { isDbConnected } from '../config/db';
import {
  getAuthenticatedUser,
  requireRole,
  checkRateLimit,
  type AuthedRequest,
} from '../middleware/auth';
import { inquirySchema } from '../lib/validation';

const router = Router();

const VALID_STATUSES = new Set([
  'NEW',
  'CONTACTED',
  'IN_DISCUSSION',
  'PROPOSAL_SENT',
  'WON',
  'CLOSED',
]);

router.get('/', requireRole(['ADMIN', 'EDITOR']), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const status = typeof req.query.status === 'string' ? req.query.status : undefined;
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : undefined;

    const query: Record<string, unknown> = {};
    if (status && status !== 'ALL') {
      query.status = status;
    }
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      query.$or = [{ fullName: regex }, { email: regex }, { company: regex }];
    }

    const leads = await LeadModel.find(query).sort({ createdAt: -1 });
    return res.status(200).json({
      leads: leads.map((l) => {
        const obj = l.toJSON();
        obj.activities = [...(obj.activities || [])].sort(
          (a: { createdAt: string }, b: { createdAt: string }) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        return obj;
      }),
    });
  } catch (err) {
    console.error('Fetch leads error:', err);
    return res.status(500).json({ error: 'Failed to fetch inquiries.' });
  }
});

router.post('/', async (req, res) => {
  const limit = checkRateLimit(req, 'public_inquiries', 8, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Rate limit exceeded. Please wait ${limit.retryAfterSec}s before submitting again.`,
    });
  }

  if (!isDbConnected()) {
    return res.status(503).json({
      error: 'Database unavailable. Configure MONGODB_URI on the Express server.',
    });
  }

  try {
    const raw = req.body || {};
    if (raw.website_hp && String(raw.website_hp).trim().length > 0) {
      return res.status(400).json({ error: 'Spam check rejected submission.' });
    }

    const parsed = inquirySchema.safeParse(raw);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid inquiry fields.',
      });
    }

    const { fullName, email, phone, company, service, budget, message, source } = parsed.data;
    const currentUser = await getAuthenticatedUser(req);

    let linkedUserId: string | null = currentUser ? currentUser.id : null;
    if (!linkedUserId) {
      const matched = await UserModel.findOne({ email }).select('_id').lean();
      if (matched) linkedUserId = String(matched._id);
    }

    const lead = await LeadModel.create({
      userId: linkedUserId,
      fullName,
      email,
      phone: phone || null,
      company: company || null,
      service,
      budget: budget || null,
      message,
      source: source || 'contact_form',
      status: 'NEW',
      activities: [
        {
          action: 'Inquiry Registered',
          notes: `Submitted for ${service}. Budget: ${budget || 'Not specified'}.`,
          performedBy: currentUser ? currentUser.email : 'Public Contact Form',
          createdAt: new Date(),
        },
      ],
    });

    try {
      await AuditLogModel.create({
        action: 'INQUIRY_SUBMITTED',
        entity: 'Lead',
        entityId: String(lead._id),
        performedBy: email,
        details: JSON.stringify({ service, company: company || null }),
      });
    } catch {
      // ignore
    }

    return res.status(200).json({
      success: true,
      emailSent: Boolean(process.env.SMTP_HOST),
      message: 'Your inquiry has been saved securely to our operations queue.',
      lead: { id: String(lead._id), fullName: lead.fullName, status: lead.status },
    });
  } catch (err) {
    console.error('Inquiry submission error:', err);
    return res.status(500).json({ error: 'Unable to save inquiry right now.' });
  }
});

router.patch('/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const { status, assignedTo, notes, newActivityNote } = req.body || {};
    if (status !== undefined && !VALID_STATUSES.has(status)) {
      return res.status(400).json({ error: 'Invalid inquiry status value.' });
    }

    const existingLead = await LeadModel.findById(req.params.id);
    if (!existingLead) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }

    const oldStatus = existingLead.status;
    if (status !== undefined) existingLead.status = status;
    if (assignedTo !== undefined) existingLead.assignedTo = assignedTo;
    if (notes !== undefined) existingLead.notes = notes;

    if (newActivityNote || (status && status !== oldStatus)) {
      existingLead.activities.push({
        action: status && status !== oldStatus ? `Status changed to ${status}` : 'Admin Note Added',
        notes: newActivityNote || `Status updated from ${oldStatus} to ${status}`,
        performedBy: req.authUser!.name,
        createdAt: new Date(),
      });
    }

    await existingLead.save();
    return res.status(200).json({ success: true, lead: existingLead });
  } catch (err) {
    console.error('Update lead error:', err);
    return res.status(500).json({ error: 'Failed to update inquiry.' });
  }
});

router.delete('/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    await LeadModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: 'INQUIRY_DELETED',
        entity: 'Lead',
        entityId: req.params.id,
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true, message: 'Inquiry deleted.' });
  } catch {
    return res.status(500).json({ error: 'Failed to delete inquiry.' });
  }
});

export default router;
