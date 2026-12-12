import fs from 'fs';
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import {
  UserModel,
  LeadModel,
  ProjectUpdateModel,
  ClientDocumentModel,
  SupportTicketModel,
  AuditLogModel,
} from '../models/index';
import { isDbConnected } from '../config/db';
import { requireAuth, checkRateLimit, type AuthedRequest } from '../middleware/auth';
import {
  profileUpdateSchema,
  changePasswordSchema,
  clientDocumentMetaSchema,
} from '../lib/validation';
import {
  saveValidatedDocumentBuffer,
  resolveSafeDocumentPath,
  deleteStoredDocumentFile,
} from '../lib/storage';

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

router.get('/overview', requireAuth, async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const user = req.authUser!;
    const [inquiries, projectUpdates, documentsCount, openTicketsCount] = await Promise.all([
      LeadModel.find({ $or: [{ userId: user.id }, { email: user.email }] }).sort({ createdAt: -1 }),
      ProjectUpdateModel.find({ userId: user.id }).sort({ updatedAt: -1 }),
      ClientDocumentModel.countDocuments({ userId: user.id }),
      SupportTicketModel.countDocuments({
        userId: user.id,
        status: { $in: ['OPEN', 'IN_PROGRESS', 'WAITING_CLIENT'] },
      }),
    ]);

    return res.status(200).json({
      inquiries,
      projectUpdates,
      documentsCount,
      openTicketsCount,
    });
  } catch {
    return res.status(500).json({ error: 'Failed to load dashboard overview.' });
  }
});

router.get('/projects', requireAuth, async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const updates = await ProjectUpdateModel.find({ userId: req.authUser!.id }).sort({
      updatedAt: -1,
    });
    return res.status(200).json({ updates });
  } catch {
    return res.status(500).json({ error: 'Failed to load project milestones.' });
  }
});

router.get('/inquiries', requireAuth, async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const user = req.authUser!;
    const [inquiries, projectUpdates] = await Promise.all([
      LeadModel.find({ $or: [{ userId: user.id }, { email: user.email }] }).sort({
        createdAt: -1,
      }),
      ProjectUpdateModel.find({ userId: user.id }).sort({ updatedAt: -1 }),
    ]);

    return res.status(200).json({
      inquiries: inquiries.map((l) => {
        const obj = l.toJSON();
        obj.activities = [...(obj.activities || [])].sort(
          (a: { createdAt: string }, b: { createdAt: string }) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        return obj;
      }),
      projectUpdates,
    });
  } catch {
    return res.status(500).json({ error: 'Failed to load dashboard data.' });
  }
});

router.get('/profile', requireAuth, async (req: AuthedRequest, res) => {
  const user = req.authUser!;
  return res.status(200).json({
    profile: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      phone: user.phone,
      company: user.company,
      jobTitle: user.jobTitle,
      bio: user.bio,
      emailVerified: user.emailVerified,
    },
  });
});

router.patch('/profile', requireAuth, async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const user = req.authUser!;
    const raw = req.body || {};

    // Explicitly block self-escalation or role tampering
    if ('role' in raw && raw.role !== user.role) {
      return res.status(403).json({ error: 'Forbidden: users cannot modify their own role.' });
    }

    const parsed = profileUpdateSchema.safeParse(raw);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid profile update input.',
      });
    }

    const updated = await UserModel.findByIdAndUpdate(
      user.id,
      {
        $set: {
          name: parsed.data.name,
          phone: parsed.data.phone ?? null,
          company: parsed.data.company ?? null,
          jobTitle: parsed.data.jobTitle ?? null,
          bio: parsed.data.bio ?? null,
        },
      },
      {
        returnDocument: 'after',
        select: 'email name role phone company jobTitle bio emailVerified',
      }
    );

    return res.status(200).json({ success: true, profile: updated });
  } catch {
    return res.status(500).json({ error: 'Unable to update profile.' });
  }
});

router.post('/password', requireAuth, async (req: AuthedRequest, res) => {
  const limit = checkRateLimit(req, 'dashboard_password', 5, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many password attempts. Wait ${limit.retryAfterSec}s.`,
    });
  }

  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });

  try {
    const user = req.authUser!;
    const parsed = changePasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid password input.',
      });
    }

    const dbUser = await UserModel.findById(user.id).select('passwordHash');
    if (!dbUser) {
      return res.status(404).json({ error: 'Account not found.' });
    }

    const currentMatches = await bcrypt.compare(
      parsed.data.currentPassword,
      dbUser.passwordHash
    );
    if (!currentMatches) {
      return res.status(400).json({ error: 'Current password is incorrect.' });
    }

    const newHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await Promise.all([
      UserModel.findByIdAndUpdate(user.id, { $set: { passwordHash: newHash } }),
      AuditLogModel.create({
        action: 'PASSWORD_CHANGED',
        entity: 'User',
        entityId: user.id,
        performedBy: user.email,
      }),
    ]);

    return res.status(200).json({
      success: true,
      message: 'Your password has been updated securely.',
    });
  } catch (err) {
    console.error('Change password error:', err);
    return res.status(500).json({ error: 'Unable to update password right now.' });
  }
});

router.get('/documents', requireAuth, async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const user = req.authUser!;
    const requestedUserId =
      typeof req.query.userId === 'string' ? req.query.userId.trim() : '';

    const query =
      user.role === 'ADMIN'
        ? requestedUserId
          ? { userId: requestedUserId }
          : {}
        : { userId: user.id };

    const docs = await ClientDocumentModel.find(query)
      .populate('userId', 'name email company')
      .sort({ createdAt: -1 });

    const documents = docs.map((d) => {
      const obj = d.toJSON();
      const userObj = obj.userId && typeof obj.userId === 'object' ? obj.userId : null;
      return {
        ...obj,
        userId: userObj ? userObj.id : obj.userId,
        user: userObj,
      };
    });

    return res.status(200).json({ documents });
  } catch {
    return res.status(500).json({ error: 'Failed to load documents.' });
  }
});

router.post('/documents', requireAuth, upload.single('file'), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const user = req.authUser!;
    const body = req.body || {};

    const metaParsed = clientDocumentMetaSchema.safeParse({
      userId: String(body.userId || ''),
      projectName: String(body.projectName || ''),
      title: String(body.title || ''),
      category: String(body.category || 'DELIVERABLE'),
      notes: String(body.notes || ''),
    });

    if (!metaParsed.success) {
      return res.status(400).json({
        error: metaParsed.error.issues[0]?.message || 'Invalid document metadata.',
      });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Please select a document file to upload.' });
    }

    const targetUserId =
      user.role === 'ADMIN' && metaParsed.data.userId ? metaParsed.data.userId : user.id;

    const targetUser = await UserModel.findById(targetUserId).select('name email company').lean();
    if (!targetUser) {
      return res.status(404).json({ error: 'Target client account not found.' });
    }

    let savedFile: ReturnType<typeof saveValidatedDocumentBuffer>;
    try {
      savedFile = saveValidatedDocumentBuffer(req.file);
    } catch (fileErr: unknown) {
      return res.status(400).json({
        error: fileErr instanceof Error ? fileErr.message : 'Invalid file upload.',
      });
    }

    const document = await ClientDocumentModel.create({
      userId: targetUserId,
      projectName: metaParsed.data.projectName,
      title: metaParsed.data.title,
      category: metaParsed.data.category,
      fileName: savedFile.originalName,
      storedFileName: savedFile.storedFileName,
      mimeType: savedFile.mimeType,
      fileSize: savedFile.size,
      uploadedBy: user.email,
      uploadedByRole: user.role === 'ADMIN' ? 'ADMIN' : 'CLIENT',
      notes: metaParsed.data.notes || null,
    });

    try {
      await AuditLogModel.create({
        action: 'DOCUMENT_UPLOADED',
        entity: 'ClientDocument',
        entityId: String(document._id),
        performedBy: user.email,
        details: JSON.stringify({
          targetUserId,
          fileName: document.fileName,
          category: document.category,
        }),
      });
    } catch {
      // Non-blocking audit write
    }

    const jsonDoc = {
      ...document.toJSON(),
      user: {
        id: String(targetUser._id),
        name: targetUser.name,
        email: targetUser.email,
        company: targetUser.company || null,
      },
    };

    return res.status(201).json({ success: true, document: jsonDoc });
  } catch (err) {
    console.error('Document upload error:', err);
    return res.status(500).json({ error: 'Failed to upload document.' });
  }
});

router.get('/documents/:id', requireAuth, async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const user = req.authUser!;
    const doc = await ClientDocumentModel.findById(req.params.id).lean();
    if (!doc) return res.status(404).json({ error: 'Document not found.' });

    if (String(doc.userId) !== user.id && user.role !== 'ADMIN') {
      return res.status(403).json({
        error: 'Forbidden: you do not have access to this document.',
      });
    }

    const diskPath = resolveSafeDocumentPath(doc.storedFileName);
    if (!diskPath) {
      return res.status(404).json({ error: 'Document file is unavailable in storage.' });
    }

    const fileBuffer = fs.readFileSync(diskPath);
    const safeDownloadName = doc.fileName.replace(/[^a-zA-Z0-9._-]/g, '_');

    res.setHeader('Content-Type', doc.mimeType || 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename="${safeDownloadName}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'private, no-store');
    return res.status(200).send(fileBuffer);
  } catch (err) {
    console.error('Document download error:', err);
    return res.status(500).json({ error: 'Unable to retrieve document.' });
  }
});

router.delete('/documents/:id', requireAuth, async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const user = req.authUser!;
    const doc = await ClientDocumentModel.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Document not found.' });

    const canDelete =
      user.role === 'ADMIN' ||
      (String(doc.userId) === user.id && doc.uploadedByRole === 'CLIENT');

    if (!canDelete) {
      return res.status(403).json({
        error: 'Forbidden: only administrators or the uploading client can delete this file.',
      });
    }

    await ClientDocumentModel.findByIdAndDelete(doc._id);
    deleteStoredDocumentFile(doc.storedFileName);

    try {
      await AuditLogModel.create({
        action: 'DOCUMENT_DELETED',
        entity: 'ClientDocument',
        entityId: String(doc._id),
        performedBy: user.email,
        details: JSON.stringify({ fileName: doc.fileName }),
      });
    } catch {
      // ignore
    }

    return res.status(200).json({ success: true, message: 'Document deleted.' });
  } catch {
    return res.status(500).json({ error: 'Failed to delete document.' });
  }
});

export default router;
