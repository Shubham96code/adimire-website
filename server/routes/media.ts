import path from 'path';
import { Router } from 'express';
import multer from 'multer';
import { MediaAssetModel, AuditLogModel } from '../models/index';
import { isDbConnected } from '../config/db';
import { requireRole, checkRateLimit, type AuthedRequest } from '../middleware/auth';
import { mediaMetaSchema } from '../lib/validation';

const router = Router();
const MAX_MEDIA_BYTES = 3 * 1024 * 1024;
const ALLOWED_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif']);
const EXT_TO_MIME: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
};

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_MEDIA_BYTES },
});

function matchesImageMagicBytes(buf: Buffer, ext: string): boolean {
  if (buf.length < 12) return false;
  if (ext === '.png') {
    return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (ext === '.gif') {
    const hdr = buf.subarray(0, 6).toString('ascii');
    return hdr === 'GIF87a' || hdr === 'GIF89a';
  }
  if (ext === '.webp') {
    return (
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (ext === '.avif') {
    return (
      buf.subarray(4, 8).toString('ascii') === 'ftyp' &&
      /^(avif|avis|mif1)/.test(buf.subarray(8, 12).toString('ascii'))
    );
  }
  return false;
}

router.get('/', requireRole(['ADMIN', 'EDITOR']), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';

    const query: Record<string, unknown> = {};
    if (category && category !== 'ALL') {
      query.category = category;
    }
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      query.$or = [{ title: regex }, { altText: regex }, { fileName: regex }];
    }

    const docs = await MediaAssetModel.find(query).select('-data').sort({ createdAt: -1 });
    const media = docs.map((d) => {
      const obj = d.toJSON();
      return {
        ...obj,
        url: `/api/media/${obj.id}/file`,
      };
    });
    return res.status(200).json({ media });
  } catch {
    return res.status(500).json({ error: 'Failed to load media library.' });
  }
});

router.post(
  '/',
  requireRole(['ADMIN', 'EDITOR']),
  upload.single('file'),
  async (req: AuthedRequest, res) => {
    const limit = checkRateLimit(req, 'admin_media_upload', 20, 60_000);
    if (!limit.allowed) {
      return res.status(429).json({ error: `Rate limit exceeded. Wait ${limit.retryAfterSec}s.` });
    }
    if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });

    try {
      const file = req.file;
      if (!file || file.size === 0) {
        return res.status(400).json({ error: 'Please select a valid image file to upload.' });
      }
      if (file.size > MAX_MEDIA_BYTES) {
        return res.status(400).json({ error: 'Image must be 3 MB or smaller.' });
      }

      const ext = path.extname(file.originalname || '').toLowerCase();
      if (!ALLOWED_EXT.has(ext) || !matchesImageMagicBytes(file.buffer, ext)) {
        return res.status(400).json({
          error: 'Invalid image binary. Only verified PNG, JPG, WEBP, GIF, and AVIF images are accepted.',
        });
      }

      const body = req.body || {};
      const parsed = mediaMetaSchema.safeParse({
        title: String(body.title || path.basename(file.originalname, ext) || 'Uploaded Image'),
        altText: String(body.altText || ''),
        category: String(body.category || 'GENERAL'),
      });
      if (!parsed.success) {
        return res.status(400).json({
          error: parsed.error.issues[0]?.message || 'Invalid media metadata.',
        });
      }

      const canonicalMime = EXT_TO_MIME[ext] || 'image/png';
      const created = await MediaAssetModel.create({
        title: parsed.data.title,
        altText: parsed.data.altText || parsed.data.title,
        category: parsed.data.category,
        fileName: path.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, '_'),
        mimeType: canonicalMime,
        fileSize: file.size,
        data: file.buffer,
        uploadedBy: req.authUser!.email,
      });

      try {
        await AuditLogModel.create({
          action: 'MEDIA_UPLOADED',
          entity: 'MediaAsset',
          entityId: String(created._id),
          performedBy: req.authUser!.email,
          details: JSON.stringify({ fileName: created.fileName, size: created.fileSize }),
        });
      } catch {
        // Non-blocking audit log
      }

      const obj = created.toJSON();
      delete obj.data;

      return res.status(201).json({
        success: true,
        media: {
          ...obj,
          url: `/api/media/${obj.id}/file`,
        },
      });
    } catch (err) {
      console.error('Media upload error:', err);
      return res.status(500).json({ error: 'Failed to upload image.' });
    }
  }
);

router.get('/:id/file', async (req, res) => {
  if (!isDbConnected()) return res.status(404).json({ error: 'Media asset unavailable.' });
  try {
    const asset = await MediaAssetModel.findById(req.params.id).select('mimeType fileName data');
    if (!asset || !asset.data) {
      return res.status(404).json({ error: 'Image not found.' });
    }
    res.setHeader('Content-Type', asset.mimeType || 'image/png');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.status(200).send(asset.data);
  } catch {
    return res.status(404).json({ error: 'Image not found.' });
  }
});

router.delete('/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const deleted = await MediaAssetModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Image asset not found.' });

    try {
      await AuditLogModel.create({
        action: 'MEDIA_DELETED',
        entity: 'MediaAsset',
        entityId: req.params.id,
        performedBy: req.authUser!.email,
      });
    } catch {
      // Non-blocking audit log
    }

    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: 'Failed to delete media asset.' });
  }
});

export default router;
