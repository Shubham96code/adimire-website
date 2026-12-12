import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { clientDocumentMetaSchema } from '@/lib/validation';
import { saveValidatedDocumentFile } from '@/lib/document-storage';

export async function GET(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req);
  if (errorResponse) return errorResponse;

  try {
    const { searchParams } = new URL(req.url);
    const requestedUserId = searchParams.get('userId')?.trim();

    const where =
      user.role === 'ADMIN'
        ? requestedUserId
          ? { userId: requestedUserId }
          : undefined
        : { userId: user.id };

    const documents = await prisma.clientDocument.findMany({
      where,
      include: {
        user: {
          select: { id: true, name: true, email: true, company: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ documents });
  } catch {
    return NextResponse.json({ error: 'Failed to load documents.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { user, errorResponse } = await requireApiRole(req);
  if (errorResponse) return errorResponse;

  try {
    const contentType = req.headers.get('content-type') || '';
    if (!contentType.includes('multipart/form-data')) {
      return NextResponse.json(
        { error: 'Document uploads must use multipart/form-data.' },
        { status: 400 }
      );
    }

    const formData = await req.formData();
    const metaParsed = clientDocumentMetaSchema.safeParse({
      userId: String(formData.get('userId') || ''),
      projectName: String(formData.get('projectName') || ''),
      title: String(formData.get('title') || ''),
      category: String(formData.get('category') || 'DELIVERABLE'),
      notes: String(formData.get('notes') || ''),
    });

    if (!metaParsed.success) {
      return NextResponse.json(
        { error: metaParsed.error.issues[0]?.message || 'Invalid document metadata.' },
        { status: 400 }
      );
    }

    const fileEntry = formData.get('file');
    if (!fileEntry || !(fileEntry instanceof File)) {
      return NextResponse.json({ error: 'Please select a document file to upload.' }, { status: 400 });
    }

    const targetUserId =
      user.role === 'ADMIN' && metaParsed.data.userId
        ? metaParsed.data.userId
        : user.id;

    const targetUser = await prisma.user.findUnique({
      where: { id: targetUserId },
      select: { id: true },
    });
    if (!targetUser) {
      return NextResponse.json({ error: 'Target client account not found.' }, { status: 404 });
    }

    let savedFile;
    try {
      savedFile = await saveValidatedDocumentFile(fileEntry);
    } catch (fileErr: unknown) {
      return NextResponse.json(
        { error: fileErr instanceof Error ? fileErr.message : 'Invalid file upload.' },
        { status: 400 }
      );
    }

    const document = await prisma.clientDocument.create({
      data: {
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
      },
      include: {
        user: {
          select: { id: true, name: true, email: true, company: true },
        },
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          action: 'DOCUMENT_UPLOADED',
          entity: 'ClientDocument',
          entityId: document.id,
          performedBy: user.email,
          details: JSON.stringify({
            targetUserId,
            fileName: document.fileName,
            category: document.category,
          }),
        },
      });
    } catch {
      // Non-blocking audit write
    }

    return NextResponse.json({ success: true, document }, { status: 201 });
  } catch (error) {
    console.error('Document upload error:', error);
    return NextResponse.json({ error: 'Failed to upload document.' }, { status: 500 });
  }
}
