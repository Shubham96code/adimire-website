import fs from 'fs';
import { Router } from 'express';
import multer from 'multer';
import { CareerOpeningModel, JobApplicationModel, AuditLogModel } from '../models/index';
import { isDbConnected } from '../config/db';
import { requireRole, checkRateLimit, type AuthedRequest } from '../middleware/auth';
import { applicationJsonSchema } from '../lib/validation';
import { saveValidatedResumeBuffer, resolveSafeResumePath } from '../lib/storage';

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const VALID_APP_STATUSES = new Set([
  'PENDING',
  'REVIEWING',
  'INTERVIEW',
  'ACCEPTED',
  'REJECTED',
]);

router.get('/', requireRole(['ADMIN']), async (_req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const applications = await JobApplicationModel.find()
      .populate('careerId', 'title department slug type location')
      .sort({ createdAt: -1 });

    const formatted = applications.map((app) => {
      const obj = app.toJSON();
      const careerDoc = obj.careerId && typeof obj.careerId === 'object' ? obj.careerId : null;
      return {
        ...obj,
        careerId: careerDoc ? careerDoc.id : obj.careerId,
        career: careerDoc,
      };
    });

    return res.status(200).json({ applications: formatted });
  } catch {
    return res.status(500).json({ error: 'Failed to load job applications.' });
  }
});

router.post('/', upload.single('resumeFile'), async (req, res) => {
  const limit = checkRateLimit(req, 'public_applications', 6, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many submissions. Please wait ${limit.retryAfterSec}s.`,
    });
  }

  if (!isDbConnected()) {
    return res.status(503).json({
      error: 'Database unavailable. Configure MONGODB_URI on the Express server.',
    });
  }

  try {
    const body = req.body || {};
    const payload = {
      careerId: String(body.careerId || ''),
      fullName: String(body.fullName || ''),
      email: String(body.email || ''),
      phone: String(body.phone || ''),
      portfolioUrl: String(body.portfolioUrl || ''),
      resumeText: String(body.resumeText || ''),
      coverLetter: String(body.coverLetter || ''),
      website_hp: String(body.website_hp || ''),
    };

    if (payload.website_hp.trim().length > 0) {
      return res.status(400).json({ error: 'Spam check rejected submission.' });
    }

    const parsed = applicationJsonSchema.safeParse(payload);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid application input.',
      });
    }

    const career = await CareerOpeningModel.findById(parsed.data.careerId)
      .select('title isActive')
      .lean();
    if (!career || !career.isActive) {
      return res.status(400).json({
        error: 'Selected role is no longer accepting applications.',
      });
    }

    let resumeMeta: ReturnType<typeof saveValidatedResumeBuffer> | null = null;
    if (req.file) {
      try {
        resumeMeta = saveValidatedResumeBuffer(req.file);
      } catch (fileErr: unknown) {
        return res.status(400).json({
          error: fileErr instanceof Error ? fileErr.message : 'Invalid resume upload.',
        });
      }
    }

    const application = await JobApplicationModel.create({
      careerId: career._id,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      portfolioUrl: parsed.data.portfolioUrl || null,
      resumeText: parsed.data.resumeText || null,
      resumeFileName: resumeMeta?.originalName || null,
      resumeFilePath: resumeMeta?.storedFileName || null,
      resumeMimeType: resumeMeta?.mimeType || null,
      resumeSize: resumeMeta?.size || null,
      coverLetter: parsed.data.coverLetter || null,
      status: 'PENDING',
    });

    try {
      await AuditLogModel.create({
        action: 'JOB_APPLICATION_SUBMITTED',
        entity: 'JobApplication',
        entityId: String(application._id),
        performedBy: parsed.data.email,
        details: JSON.stringify({
          careerId: String(career._id),
          role: career.title,
          hasResumeFile: Boolean(resumeMeta),
        }),
      });
    } catch {
      // ignore
    }

    return res.status(201).json({
      success: true,
      emailSent: Boolean(process.env.SMTP_HOST),
      message: 'Application submitted successfully to our hiring team.',
      application: {
        id: String(application._id),
        fullName: application.fullName,
        resumeFileName: application.resumeFileName,
        status: application.status,
      },
    });
  } catch (err) {
    console.error('Application submission error:', err);
    return res.status(500).json({ error: 'Unable to submit application.' });
  }
});

router.patch('/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const { status, notes } = req.body || {};
    if (status !== undefined && !VALID_APP_STATUSES.has(status)) {
      return res.status(400).json({ error: 'Invalid application status.' });
    }

    const updated = await JobApplicationModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...(status !== undefined && { status }),
          ...(notes !== undefined && { notes: String(notes) }),
        },
      },
      { returnDocument: 'after' }
    );
    if (!updated) return res.status(404).json({ error: 'Application not found.' });

    try {
      await AuditLogModel.create({
        action: 'APPLICATION_UPDATED',
        entity: 'JobApplication',
        entityId: String(updated._id),
        performedBy: req.authUser!.email,
        details: JSON.stringify({ status: updated.status }),
      });
    } catch {
      // ignore
    }

    return res.status(200).json({ success: true, application: updated });
  } catch {
    return res.status(500).json({ error: 'Failed to update application.' });
  }
});

router.delete('/:id', requireRole(['ADMIN']), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    await JobApplicationModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: 'Failed to delete application.' });
  }
});

router.get('/:id/resume', requireRole(['ADMIN']), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const application = await JobApplicationModel.findById(req.params.id)
      .select('resumeFileName resumeFilePath resumeMimeType')
      .lean();

    if (!application || !application.resumeFilePath) {
      return res.status(404).json({ error: 'Resume file not found.' });
    }

    const diskPath = resolveSafeResumePath(application.resumeFilePath);
    if (!diskPath) {
      return res.status(404).json({ error: 'Resume file is unavailable in storage.' });
    }

    const fileBuffer = fs.readFileSync(diskPath);
    const safeDownloadName = (application.resumeFileName || 'candidate-resume.pdf').replace(
      /[^a-zA-Z0-9._-]/g,
      '_'
    );

    res.setHeader('Content-Type', application.resumeMimeType || 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename="${safeDownloadName}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'private, no-store');
    return res.status(200).send(fileBuffer);
  } catch (err) {
    console.error('Resume download error:', err);
    return res.status(500).json({ error: 'Unable to retrieve resume file.' });
  }
});

export default router;
