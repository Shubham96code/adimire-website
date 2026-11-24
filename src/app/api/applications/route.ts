import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { checkRateLimit } from '@/lib/rate-limit';
import { applicationJsonSchema } from '@/lib/validation';
import { saveValidatedResumeFile } from '@/lib/resume-storage';

export async function GET(req: NextRequest) {
  const { errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const applications = await prisma.jobApplication.findMany({
      include: { career: true },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ applications });
  } catch {
    return NextResponse.json({ error: 'Failed to load job applications.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(req, 'public_applications', 6, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many submissions. Please wait ${limit.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const contentType = req.headers.get('content-type') || '';
    let payload: Record<string, string> = {};
    let uploadedFile: File | null = null;

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      payload = {
        careerId: String(formData.get('careerId') || ''),
        fullName: String(formData.get('fullName') || ''),
        email: String(formData.get('email') || ''),
        phone: String(formData.get('phone') || ''),
        portfolioUrl: String(formData.get('portfolioUrl') || ''),
        resumeText: String(formData.get('resumeText') || ''),
        coverLetter: String(formData.get('coverLetter') || ''),
        website_hp: String(formData.get('website_hp') || ''),
      };
      const fileEntry = formData.get('resumeFile');
      if (fileEntry && fileEntry instanceof File && fileEntry.size > 0) {
        uploadedFile = fileEntry;
      }
    } else {
      const jsonBody = await req.json();
      payload = {
        careerId: String(jsonBody.careerId || ''),
        fullName: String(jsonBody.fullName || ''),
        email: String(jsonBody.email || ''),
        phone: String(jsonBody.phone || ''),
        portfolioUrl: String(jsonBody.portfolioUrl || ''),
        resumeText: String(jsonBody.resumeText || ''),
        coverLetter: String(jsonBody.coverLetter || ''),
        website_hp: String(jsonBody.website_hp || ''),
      };
    }

    if (payload.website_hp && payload.website_hp.trim().length > 0) {
      return NextResponse.json({ error: 'Spam check rejected submission.' }, { status: 400 });
    }

    const parsed = applicationJsonSchema.safeParse(payload);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid application input.' },
        { status: 400 }
      );
    }

    // Verify career opening exists and is active
    const career = await prisma.careerOpening.findUnique({
      where: { id: parsed.data.careerId },
      select: { id: true, title: true, isActive: true },
    });

    if (!career || !career.isActive) {
      return NextResponse.json(
        { error: 'Selected role is no longer accepting applications.' },
        { status: 400 }
      );
    }

    let resumeMeta: {
      storedFileName: string;
      originalName: string;
      mimeType: string;
      size: number;
    } | null = null;

    if (uploadedFile) {
      try {
        resumeMeta = await saveValidatedResumeFile(uploadedFile);
      } catch (fileErr: unknown) {
        return NextResponse.json(
          { error: fileErr instanceof Error ? fileErr.message : 'Invalid resume upload.' },
          { status: 400 }
        );
      }
    }

    const application = await prisma.jobApplication.create({
      data: {
        careerId: career.id,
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
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'JOB_APPLICATION_SUBMITTED',
          entity: 'JobApplication',
          entityId: application.id,
          performedBy: parsed.data.email,
          details: JSON.stringify({
            careerId: career.id,
            role: career.title,
            hasResumeFile: Boolean(resumeMeta),
          }),
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json(
      {
        success: true,
        emailSent: Boolean(process.env.SMTP_HOST),
        message: 'Application submitted successfully to our hiring team.',
        application: {
          id: application.id,
          fullName: application.fullName,
          resumeFileName: application.resumeFileName,
          status: application.status,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Application submission error:', error);
    return NextResponse.json({ error: 'Unable to submit application.' }, { status: 500 });
  }
}
