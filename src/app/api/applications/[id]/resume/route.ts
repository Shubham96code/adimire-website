import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { resolveSafeResumePath } from '@/lib/resume-storage';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const { errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const application = await prisma.jobApplication.findUnique({
      where: { id: params.id },
      select: {
        resumeFileName: true,
        resumeFilePath: true,
        resumeMimeType: true,
      },
    });

    if (!application || !application.resumeFilePath) {
      return NextResponse.json({ error: 'Resume file not found.' }, { status: 404 });
    }

    const diskPath = resolveSafeResumePath(application.resumeFilePath);
    if (!diskPath) {
      return NextResponse.json(
        { error: 'Resume file is unavailable in storage.' },
        { status: 404 }
      );
    }

    const fileBuffer = fs.readFileSync(diskPath);
    const safeDownloadName = (application.resumeFileName || 'candidate-resume.pdf').replace(
      /[^a-zA-Z0-9._-]/g,
      '_'
    );

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': application.resumeMimeType || 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${safeDownloadName}"`,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'private, no-store',
      },
    });
  } catch (error) {
    console.error('Resume download error:', error);
    return NextResponse.json({ error: 'Unable to retrieve resume file.' }, { status: 500 });
  }
}
