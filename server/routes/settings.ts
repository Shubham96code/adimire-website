import { Router } from 'express';
import { SiteSettingModel, AuditLogModel } from '../models/index';
import { isDbConnected } from '../config/db';
import { requireRole, checkRateLimit, type AuthedRequest } from '../middleware/auth';
import { SEED_SETTINGS } from '../data/seed-data';

const router = Router();

const CONTENT_SETTING_KEYS = new Set([
  'meta_description',
  'seo_keywords',
  'og_title',
  'og_description',
  'og_image',
  'home_badge',
  'home_headline_prefix',
  'home_headline_highlight',
  'home_headline_suffix',
  'home_subheadline',
  'home_primary_cta',
  'home_secondary_cta',
  'home_cta_title_prefix',
  'home_cta_title_highlight',
  'home_cta_title_suffix',
  'home_cta_subtitle',
  'about_badge',
  'about_headline_prefix',
  'about_headline_highlight',
  'about_headline_suffix',
  'about_intro',
  'about_mission_title',
  'about_mission_body',
  'about_craft_title',
  'about_craft_body',
]);

const SYSTEM_SETTING_KEYS = new Set([
  'site_title',
  'site_tagline',
  'contact_email',
  'contact_phone',
  'office_address',
  'website_url',
  'announcement_banner',
  'social_whatsapp',
  'social_linkedin',
  'social_github',
  'social_twitter',
  'social_instagram',
  'footer_description',
  'footer_copyright',
]);

const ALL_SETTING_KEYS = new Set([...SYSTEM_SETTING_KEYS, ...CONTENT_SETTING_KEYS]);

async function persistSettings(
  body: Record<string, unknown>,
  allowedKeys: Set<string>,
  performedBy: string
) {
  for (const [key, value] of Object.entries(body)) {
    if (allowedKeys.has(key) && typeof value === 'string') {
      await SiteSettingModel.findOneAndUpdate(
        { key },
        { $set: { key, value: value.trim().slice(0, 2000) } },
        { upsert: true, returnDocument: 'after' }
      );
    }
  }

  try {
    await AuditLogModel.create({
      action: 'SETTINGS_UPDATED',
      entity: 'SiteSetting',
      performedBy,
    });
  } catch {
    // Non-blocking audit log
  }
}

router.get('/', async (_req, res) => {
  try {
    const settingsMap: Record<string, string> = {};
    SEED_SETTINGS.forEach((s) => {
      settingsMap[s.key] = s.value;
    });
    if (!isDbConnected()) {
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
  const limit = checkRateLimit(req, 'admin_settings_write', 25, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({ error: `Rate limit exceeded. Wait ${limit.retryAfterSec}s.` });
  }
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    await persistSettings(
      (req.body || {}) as Record<string, unknown>,
      ALL_SETTING_KEYS,
      req.authUser!.email
    );
    return res.status(200).json({ success: true, message: 'Settings saved.' });
  } catch {
    return res.status(500).json({ error: 'Failed to save settings.' });
  }
});

router.post('/content', requireRole(['ADMIN', 'EDITOR']), async (req: AuthedRequest, res) => {
  const limit = checkRateLimit(req, 'admin_content_settings_write', 25, 60_000);
  if (!limit.allowed) {
    return res.status(429).json({ error: `Rate limit exceeded. Wait ${limit.retryAfterSec}s.` });
  }
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    await persistSettings(
      (req.body || {}) as Record<string, unknown>,
      CONTENT_SETTING_KEYS,
      req.authUser!.email
    );
    return res.status(200).json({ success: true, message: 'Page content published.' });
  } catch {
    return res.status(500).json({ error: 'Failed to save page content.' });
  }
});

export default router;
