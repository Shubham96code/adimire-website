import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const MAX_DOCUMENT_BYTES = 10 * 1024 * 1024;

const RESUME_EXT = new Set(['.pdf', '.doc', '.docx']);
const RESUME_MIMES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream',
]);

const DOC_EXT = new Set(['.pdf', '.doc', '.docx', '.png', '.jpg', '.jpeg', '.txt']);
const DOC_EXT_TO_MIME: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.txt': 'text/plain; charset=utf-8',
};
const DOC_MIMES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/png',
  'image/jpeg',
  'text/plain',
  'application/octet-stream',
]);

function isServerlessRuntime(): boolean {
  return Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
}

export function getResumeStorageDir(): string {
  const baseDir = isServerlessRuntime()
    ? '/tmp/adimire-resumes'
    : path.resolve(process.cwd(), 'storage', 'resumes');
  if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir, { recursive: true });
  }
  return baseDir;
}

export function getDocumentStorageDir(): string {
  const baseDir = isServerlessRuntime()
    ? '/tmp/adimire-documents'
    : path.resolve(process.cwd(), 'storage', 'documents');
  if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir, { recursive: true });
  }
  return baseDir;
}

function matchesMagicBytes(buf: Buffer, ext: string): boolean {
  if (ext === '.txt') {
    if (buf.length === 0) return false;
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

export interface UploadedFileInput {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

export function saveValidatedResumeBuffer(file: UploadedFileInput): {
  storedFileName: string;
  originalName: string;
  mimeType: string;
  size: number;
} {
  if (!file.buffer || file.size === 0) {
    throw new Error('Uploaded resume file is empty.');
  }
  if (file.size > MAX_RESUME_BYTES) {
    throw new Error('Resume file exceeds the 5 MB limit.');
  }

  const originalName = path.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, '_');
  const ext = path.extname(originalName).toLowerCase();

  if (!RESUME_EXT.has(ext)) {
    throw new Error('Invalid file type. Only .pdf, .doc, and .docx files are accepted.');
  }

  const mimeType = (file.mimetype || 'application/octet-stream').split(';')[0].trim();
  if (!RESUME_MIMES.has(mimeType)) {
    throw new Error('Unsupported file MIME type for resume upload.');
  }

  if (!matchesMagicBytes(file.buffer, ext)) {
    throw new Error('File contents do not match a valid PDF, DOC, or DOCX signature.');
  }

  const storedFileName = `${crypto.randomUUID()}${ext}`;
  const targetPath = path.join(getResumeStorageDir(), storedFileName);
  fs.writeFileSync(targetPath, file.buffer);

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
  return fs.existsSync(fullPath) ? fullPath : null;
}

export function saveValidatedDocumentBuffer(file: UploadedFileInput): {
  storedFileName: string;
  originalName: string;
  mimeType: string;
  size: number;
} {
  if (!file.buffer || file.size === 0) {
    throw new Error('Uploaded document file is empty.');
  }
  if (file.size > MAX_DOCUMENT_BYTES) {
    throw new Error('Document file exceeds the 10 MB limit.');
  }

  const originalName = path.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, '_');
  const ext = path.extname(originalName).toLowerCase();

  if (!DOC_EXT.has(ext)) {
    throw new Error(
      'Invalid file type. Allowed formats: .pdf, .doc, .docx, .png, .jpg, .jpeg, .txt.'
    );
  }

  const mimeType = (file.mimetype || 'application/octet-stream').split(';')[0].trim();
  if (!DOC_MIMES.has(mimeType)) {
    throw new Error('Unsupported MIME type for document upload.');
  }

  if (!matchesMagicBytes(file.buffer, ext)) {
    throw new Error('File signature does not match a valid PDF, Office, image, or text document.');
  }

  const storedFileName = `${crypto.randomUUID()}${ext}`;
  const targetPath = path.join(getDocumentStorageDir(), storedFileName);
  fs.writeFileSync(targetPath, file.buffer);

  return {
    storedFileName,
    originalName,
    mimeType: DOC_EXT_TO_MIME[ext] || mimeType,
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
  return fs.existsSync(fullPath) ? fullPath : null;
}

export function deleteStoredDocumentFile(storedFileName: string): void {
  const diskPath = resolveSafeDocumentPath(storedFileName);
  if (diskPath) {
    try {
      fs.unlinkSync(diskPath);
    } catch {
      // ignore
    }
  }
}
