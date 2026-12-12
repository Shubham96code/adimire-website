import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const MAX_DOCUMENT_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_EXTENSIONS = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.png',
  '.jpg',
  '.jpeg',
  '.txt',
]);

const EXT_TO_MIME: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.txt': 'text/plain; charset=utf-8',
};

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/png',
  'image/jpeg',
  'text/plain',
  'application/octet-stream',
]);

export function getDocumentStorageDir(): string {
  const baseDir = process.env.VERCEL
    ? '/tmp/adimire-documents'
    : path.resolve(process.cwd(), 'storage', 'documents');
  if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir, { recursive: true });
  }
  return baseDir;
}

function matchesDocumentMagicBytes(buf: Buffer, ext: string): boolean {
  if (ext === '.txt') {
    if (buf.length === 0) return false;
    // Reject obvious binary executables or null-byte payloads
    for (let i = 0; i < Math.min(buf.length, 4096); i++) {
      if (buf[i] === 0) return false;
    }
    return true;
  }

  if (buf.length < 4) return false;
  if (ext === '.pdf') {
    return buf.subarray(0, 4).toString('ascii') === '%PDF';
  }
  if (ext === '.docx') {
    return buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
  }
  if (ext === '.doc') {
    return buf[0] === 0xd0 && buf[1] === 0xcf && buf[2] === 0x11 && buf[3] === 0xe0;
  }
  if (ext === '.png') {
    return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  return false;
}

export async function saveValidatedDocumentFile(file: File): Promise<{
  storedFileName: string;
  originalName: string;
  mimeType: string;
  size: number;
}> {
  if (file.size === 0) {
    throw new Error('Uploaded document file is empty.');
  }
  if (file.size > MAX_DOCUMENT_BYTES) {
    throw new Error('Document file exceeds the 10 MB limit.');
  }

  const originalName = path.basename(file.name).replace(/[^a-zA-Z0-9._-]/g, '_');
  const ext = path.extname(originalName).toLowerCase();

  if (!ALLOWED_EXTENSIONS.has(ext)) {
    throw new Error(
      'Invalid file type. Allowed formats: .pdf, .doc, .docx, .png, .jpg, .jpeg, .txt.'
    );
  }

  const mimeType = (file.type || 'application/octet-stream').split(';')[0].trim();
  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    throw new Error('Unsupported MIME type for document upload.');
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (!matchesDocumentMagicBytes(buffer, ext)) {
    throw new Error('File signature does not match a valid PDF, Office, image, or text document.');
  }

  const storedFileName = `${crypto.randomUUID()}${ext}`;
  const targetDir = getDocumentStorageDir();
  const targetPath = path.join(targetDir, storedFileName);

  fs.writeFileSync(targetPath, buffer);

  return {
    storedFileName,
    originalName,
    mimeType: EXT_TO_MIME[ext] || mimeType,
    size: file.size,
  };
}

export function resolveSafeDocumentPath(storedFileName: string): string | null {
  const sanitized = path.basename(storedFileName);
  if (
    sanitized !== storedFileName ||
    !/^[a-f0-9-]+\.(pdf|doc|docx|png|jpg|jpeg|txt)$/i.test(sanitized)
  ) {
    return null;
  }
  const fullPath = path.join(getDocumentStorageDir(), sanitized);
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  return fullPath;
}

export function deleteStoredDocumentFile(storedFileName: string): void {
  const diskPath = resolveSafeDocumentPath(storedFileName);
  if (diskPath) {
    try {
      fs.unlinkSync(diskPath);
    } catch {
      // Ignore cleanup errors if already removed
    }
  }
}
