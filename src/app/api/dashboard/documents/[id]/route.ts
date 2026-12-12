import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import {
  resolveSafeDocumentPath,
  deleteStoredDocumentFile,
} from '@/lib/document-storage';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req);
  if (errorResponse) return errorResponse;

  try {
    const doc = await prisma.clientDocument.findUnique({
      where: { id: params.id },
    });

    if (!doc) {
      return NextResponse.json({ error: 'Document not found.' }, { status: 404 });
    }

    if (doc.userId !== user.id && user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Forbidden: you do not have access to this document.' },
        { status: 403 }
      );
    }

    const diskPath = resolveSafeDocumentPath(doc.storedFileName);
    if (!diskPath) {
      return NextResponse.json(
        { error: 'Document file is unavailable in storage.' },
        { status: 404 }
      );
    }

    const fileBuffer = fs.readFileSync(diskPath);
    const safeDownloadName = doc.fileName.replace(/[^a-zA-Z0-9._-]/g, '_');

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': doc.mimeType || 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${safeDownloadName}"`,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'private, no-store',
      },
    });
  } catch (error) {
    console.error('Document download error:', error);
    return NextResponse.json({ error: 'Unable to retrieve document.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req);
  if (errorResponse) return errorResponse;

  try {
    const doc = await prisma.clientDocument.findUnique({
      where: { id: params.id },
    });

    if (!doc) {
      return NextResponse.json({ error: 'Document not found.' }, { status: 404 });
    }

    const canDelete =
      user.role === 'ADMIN' ||
      (doc.userId === user.id && doc.uploadedByRole === 'CLIENT');

    if (!canDelete) {
      return NextResponse.json(
        { error: 'Forbidden: only administrators or the uploading client can delete this file.' },
        { status: 403 }
      );
    }

    await prisma.clientDocument.delete({ where: { id: doc.id } });
    deleteStoredDocumentFile(doc.storedFileName);

    try {
      await prisma.auditLog.create({
        data: {
          action: 'DOCUMENT_DELETED',
          entity: 'ClientDocument',
          entityId: doc.id,
          performedBy: user.email,
          details: JSON.stringify({ fileName: doc.fileName }),
        },
      });
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, message: 'Document deleted.' });
  } catch {
    return NextResponse.json({ error: 'Failed to delete document.' }, { status: 500 });
  }
}
