import { Router } from 'express';
import { SupportTicketModel, UserModel, AuditLogModel } from '../models/index';
import { isDbConnected } from '../config/db';
import {
  requireAuth,
  requireRole,
  checkRateLimit,
  type AuthedRequest,
} from '../middleware/auth';
import {
  supportTicketSchema,
  supportReplySchema,
  supportPatchSchema,
} from '../lib/validation';

const router = Router();

function formatTicket(doc: { toJSON: () => Record<string, unknown> }) {
  const obj = doc.toJSON();
  const userObj = obj.userId && typeof obj.userId === 'object' ? (obj.userId as { id: string }) : null;
  return {
    ...obj,
    userId: userObj ? userObj.id : obj.userId,
    user: userObj,
  };
}

router.get('/', requireAuth, async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const user = req.authUser!;
    const status = typeof req.query.status === 'string' ? req.query.status.trim() : '';
    const priority = typeof req.query.priority === 'string' ? req.query.priority.trim() : '';

    const query: Record<string, unknown> = {};
    if (user.role !== 'ADMIN') {
      query.userId = user.id;
    }
    if (status && status !== 'ALL') {
      query.status = status;
    }
    if (priority && priority !== 'ALL') {
      query.priority = priority;
    }

    const tickets = await SupportTicketModel.find(query)
      .populate('userId', 'name email company')
      .sort({ updatedAt: -1 });

    return res.status(200).json({ tickets: tickets.map(formatTicket) });
  } catch {
    return res.status(500).json({ error: 'Failed to load support tickets.' });
  }
});

router.post('/', requireAuth, async (req: AuthedRequest, res) => {
  const limit = checkRateLimit(req, 'support_ticket_create', 10, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many requests. Please wait ${limit.retryAfterSec}s.`,
    });
  }

  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });

  try {
    const user = req.authUser!;
    const parsed = supportTicketSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid support request input.',
      });
    }

    const d = parsed.data;
    const ticket = await SupportTicketModel.create({
      userId: user.id,
      subject: d.subject,
      category: d.category,
      priority: d.priority,
      status: 'OPEN',
      description: d.description,
      replies: [],
    });

    const userDoc = await UserModel.findById(user.id).select('name email company').lean();

    try {
      await AuditLogModel.create({
        action: 'SUPPORT_TICKET_CREATED',
        entity: 'SupportTicket',
        entityId: String(ticket._id),
        performedBy: user.email,
        details: JSON.stringify({ category: d.category, priority: d.priority }),
      });
    } catch {
      // ignore
    }

    return res.status(201).json({
      success: true,
      ticket: {
        ...ticket.toJSON(),
        user: userDoc
          ? {
              id: String(userDoc._id),
              name: userDoc.name,
              email: userDoc.email,
              company: userDoc.company || null,
            }
          : null,
      },
    });
  } catch (err) {
    console.error('Support ticket create error:', err);
    return res.status(500).json({ error: 'Failed to create support request.' });
  }
});

router.get('/:id', requireAuth, async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const user = req.authUser!;
    const ticket = await SupportTicketModel.findById(req.params.id).populate(
      'userId',
      'name email company'
    );
    if (!ticket) return res.status(404).json({ error: 'Support ticket not found.' });

    const formatted = formatTicket(ticket);
    if (String(formatted.userId) !== user.id && user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden.' });
    }

    return res.status(200).json({ ticket: formatted });
  } catch {
    return res.status(500).json({ error: 'Failed to load support ticket.' });
  }
});

router.patch('/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const parsed = supportPatchSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid ticket update payload.',
      });
    }

    const d = parsed.data;
    const ticket = await SupportTicketModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...(d.status !== undefined && { status: d.status }),
          ...(d.priority !== undefined && { priority: d.priority }),
          ...(d.adminNotes !== undefined && { adminNotes: d.adminNotes }),
        },
      },
      { returnDocument: 'after' }
    ).populate('userId', 'name email company');

    if (!ticket) return res.status(404).json({ error: 'Support ticket not found.' });

    try {
      await AuditLogModel.create({
        action: 'SUPPORT_TICKET_UPDATED',
        entity: 'SupportTicket',
        entityId: String(ticket._id),
        performedBy: req.authUser!.email,
        details: JSON.stringify({ status: ticket.status, priority: ticket.priority }),
      });
    } catch {
      // ignore
    }

    return res.status(200).json({ success: true, ticket: formatTicket(ticket) });
  } catch {
    return res.status(500).json({ error: 'Failed to update support ticket.' });
  }
});

router.delete('/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    await SupportTicketModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: 'SUPPORT_TICKET_DELETED',
        entity: 'SupportTicket',
        entityId: req.params.id,
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true, message: 'Support ticket removed.' });
  } catch {
    return res.status(500).json({ error: 'Failed to delete support ticket.' });
  }
});

router.post('/:id/replies', requireAuth, async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const user = req.authUser!;
    const ticket = await SupportTicketModel.findById(req.params.id);
    if (!ticket) return res.status(404).json({ error: 'Support ticket not found.' });

    if (String(ticket.userId) !== user.id && user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden.' });
    }

    const parsed = supportReplySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid reply message.',
      });
    }

    const nextStatus =
      user.role === 'ADMIN' && ticket.status === 'OPEN'
        ? 'IN_PROGRESS'
        : user.role !== 'ADMIN' && ticket.status === 'WAITING_CLIENT'
          ? 'IN_PROGRESS'
          : undefined;

    if (nextStatus) {
      ticket.status = nextStatus;
    }

    ticket.replies.push({
      authorId: user.id,
      authorName: user.name,
      authorRole: user.role,
      message: parsed.data.message,
      createdAt: new Date(),
    });
    await ticket.save();

    const createdReply = ticket.replies[ticket.replies.length - 1];
    return res.status(201).json({
      success: true,
      reply: createdReply.toJSON ? createdReply.toJSON() : createdReply,
    });
  } catch {
    return res.status(500).json({ error: 'Failed to post support reply.' });
  }
});

export default router;
