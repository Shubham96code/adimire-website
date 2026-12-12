import { Router } from 'express';
import { SiteSettingModel, AuditLogModel } from '../models/index';
import { isDbConnected } from '../config/db';
import { requireRole, type AuthedRequest } from '../middleware/auth';
import { SEED_SETTINGS } from '../data/seed-data';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const settingsMap: Record<string, string> = {};
    if (!isDbConnected()) {
      SEED_SETTINGS.forEach((s) => {
        settingsMap[s.key] = s.value;
      });
      return res.status(200).json({ settings: settingsMap });
    }
    const settings = await SiteSettingModel.find();
    settings.forEach((s) => {
      settingsMap[s.key] = s.value;
    });
    return res.status(200).json({ settings: settingsMap });
  } catch {
    return res.status(500).json({ error: 'Failed to load site settings.' });
  }
});

router.post('/', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const body = req.body || {};
    const allowedKeys = new Set([
      'site_title',
      'site_tagline',
      'contact_email',
      'contact_phone',
      'office_address',
      'website_url',
      'meta_description',
      'announcement_banner',
    ]);

    for (const [key, value] of Object.entries(body)) {
      if (allowedKeys.has(key) && typeof value === 'string') {
        await SiteSettingModel.findOneAndUpdate(
          { key },
          { $set: { key, value: value.trim() } },
          { upsert: true, returnDocument: 'after' }
        );
      }
    }

    try {
      await AuditLogModel.create({
        action: 'SETTINGS_UPDATED',
        entity: 'SiteSetting',
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }

    return res.status(200).json({ success: true, message: 'Settings saved.' });
  } catch {
    return res.status(500).json({ error: 'Failed to save settings.' });
  }
});

export default router;
