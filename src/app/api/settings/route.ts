import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';

export async function GET() {
  try {
    const settings = await prisma.siteSetting.findMany();
    const settingsMap: Record<string, string> = {};
    settings.forEach((s) => {
      settingsMap[s.key] = s.value;
    });
    return NextResponse.json({ settings: settingsMap });
  } catch {
    return NextResponse.json({ error: 'Failed to load site settings.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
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
        await prisma.siteSetting.upsert({
          where: { key },
          update: { value: value.trim() },
          create: { key, value: value.trim() },
        });
      }
    }

    try {
      await prisma.auditLog.create({
        data: {
          action: 'SETTINGS_UPDATED',
          entity: 'SiteSetting',
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, message: 'Settings saved.' });
  } catch {
    return NextResponse.json({ error: 'Failed to save settings.' }, { status: 500 });
  }
}
