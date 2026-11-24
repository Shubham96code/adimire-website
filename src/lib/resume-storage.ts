import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5MB

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream',
]);

export function getResumeStorageDir(): string {
  const baseDir = process.env.VERCEL
    ? '/tmp/adimire-resumes'
    : path.resolve(process.cwd(), 'storage', 'resumes');
  if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir, { recursive: true });
  }
  return baseDir;
}

function matchesMagicBytes(buf: Buffer, ext: string): boolean {
  if (buf.length < 4) return false;
  if (ext === '.pdf') {
    return buf.subarray(0, 4).toString('ascii') === '%PDF';
  }
  if (ext === '.docx') {
    return buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
  }
  if (ext === '.doc') {
    return (
      buf[0] === 0xd0 &&
      buf[1] === 0xcf &&
      buf[2] === 0x11 &&
      buf[3] === 0xe0
    );
  }
  return false;
}

export async function saveValidatedResumeFile(file: File): Promise<{
  storedFileName: string;
  originalName: string;
  mimeType: string;
  size: number;
}> {
  if (file.size === 0) {
    throw new Error('Uploaded resume file is empty.');
  }
  if (file.size > MAX_RESUME_BYTES) {
    throw new Error('Resume file exceeds the 5 MB limit.');
  }

  const originalName = path.basename(file.name).replace(/[^a-zA-Z0-9._-]/g, '_');
  const ext = path.extname(originalName).toLowerCase();

  if (!ALLOWED_EXTENSIONS.has(ext)) {
    throw new Error('Invalid file type. Only .pdf, .doc, and .docx files are accepted.');
  }

  const mimeType = file.type || 'application/octet-stream';
  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    throw new Error('Unsupported file MIME type for resume upload.');
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (!matchesMagicBytes(buffer, ext)) {
    throw new Error('File contents do not match a valid PDF, DOC, or DOCX signature.');
  }

  const storedFileName = `${crypto.randomUUID()}${ext}`;
  const targetDir = getResumeStorageDir();
  const targetPath = path.join(targetDir, storedFileName);

  fs.writeFileSync(targetPath, buffer);

  return {
    storedFileName,
    originalName,
    mimeType: ext === '.pdf' ? 'application/pdf' : mimeType,
    size: file.size,
  };
}

export function resolveSafeResumePath(storedFileName: string): string | null {
  const sanitized = path.basename(storedFileName);
  if (sanitized !== storedFileName || !/^[a-f0-9-]+\.(pdf|doc|docx)$/i.test(sanitized)) {
    return null;
  }
  const fullPath = path.join(getResumeStorageDir(), sanitized);
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  return fullPath;
}
