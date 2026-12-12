import { z } from 'zod';

const strongPassword = z
  .string()
  .min(8, 'Password must be at least 8 characters long.')
  .max(128, 'Password is too long.')
  .regex(/[A-Z]/, 'Password must include at least one uppercase letter.')
  .regex(/[a-z]/, 'Password must include at least one lowercase letter.')
  .regex(/[0-9]/, 'Password must include at least one number.');

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, 'Full name must be at least 2 characters.').max(100),
    email: z.string().trim().email('Please enter a valid work or personal email.').toLowerCase(),
    company: z.string().trim().max(120).optional().or(z.literal('')),
    phone: z.string().trim().max(30).optional().or(z.literal('')),
    password: strongPassword,
    confirmPassword: z.string(),
    website_hp: z.string().max(0).optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.').toLowerCase(),
  password: z.string().min(1, 'Password is required.').max(128),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Please enter a valid registered email.').toLowerCase(),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().trim().min(16, 'Invalid reset token.'),
    password: strongPassword,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const profileUpdateSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.').max(100),
  phone: z.string().trim().max(30).optional().nullable(),
  company: z.string().trim().max(120).optional().nullable(),
  jobTitle: z.string().trim().max(120).optional().nullable(),
  bio: z.string().trim().max(600).optional().nullable(),
});

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required.').max(100),
  email: z.string().trim().email('Valid email address is required.').toLowerCase(),
  company: z.string().trim().max(120).optional().or(z.literal('')),
  phone: z.string().trim().max(30).optional().or(z.literal('')),
  service: z.string().trim().min(2, 'Please select a service.').max(120),
  budget: z.string().trim().max(60).optional().or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(15, 'Please provide at least 15 characters describing your project.')
    .max(4000),
  source: z.string().trim().max(50).optional(),
  website_hp: z.string().max(0, 'Spam submission rejected.').optional(),
});

export const applicationJsonSchema = z.object({
  careerId: z.string().trim().min(1, 'Please select an open role.'),
  fullName: z.string().trim().min(2, 'Full name is required.').max(100),
  email: z.string().trim().email('Valid email is required.').toLowerCase(),
  phone: z.string().trim().min(7, 'Valid phone number is required.').max(30),
  portfolioUrl: z
    .string()
    .trim()
    .url('Portfolio/GitHub must be a valid URL starting with http:// or https://')
    .optional()
    .or(z.literal('')),
  resumeText: z.string().trim().max(5000).optional().or(z.literal('')),
  coverLetter: z.string().trim().max(3000).optional().or(z.literal('')),
  website_hp: z.string().max(0, 'Spam submission rejected.').optional(),
});

export const portfolioSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens.'),
  title: z.string().trim().min(3).max(160),
  clientName: z.string().trim().min(2).max(140),
  projectType: z.enum([
    'INTERNAL_PROTOTYPE',
    'CONCEPT_PLATFORM',
    'REFERENCE_ARCHITECTURE',
    'CLIENT_WORK',
  ]),
  status: z.enum(['PROTOTYPE', 'IN_DEVELOPMENT', 'LIVE_DEMO', 'COMPLETED']),
  category: z.string().trim().min(2).max(100),
  industry: z.string().trim().min(2).max(100),
  description: z.string().trim().min(10).max(2000),
  challenge: z.string().trim().min(10).max(2000),
  solution: z.string().trim().min(10).max(2000),
  results: z.array(z.string().trim().min(1)).optional().default([]),
  techStack: z.array(z.string().trim().min(1)).optional().default([]),
  screenshots: z.array(z.string().trim().min(1)).optional().default([]),
  liveUrl: z.string().trim().max(300).optional().nullable(),
  isFeatured: z.boolean().optional().default(false),
  order: z.number().int().min(0).max(999).optional().default(0),
});

export const blogPostSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens.'),
  title: z.string().trim().min(5).max(180),
  excerpt: z.string().trim().min(15).max(600),
  content: z.string().trim().min(40).max(20000),
  coverImage: z.string().trim().max(300).optional().nullable(),
  author: z.string().trim().min(2).max(100).optional().default('Adimire Engineering Team'),
  readTime: z.string().trim().min(2).max(30).optional().default('5 min read'),
  category: z.string().trim().min(2).max(80),
  tags: z.array(z.string().trim().min(1)).optional().default([]),
  isPublished: z.boolean().optional().default(true),
});

export const careerSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens.'),
  title: z.string().trim().min(3).max(150),
  department: z.string().trim().min(2).max(100),
  location: z.string().trim().min(2).max(120),
  type: z.enum(['FULL_TIME', 'INTERNSHIP', 'CONTRACT']),
  experience: z.string().trim().min(2).max(100),
  description: z.string().trim().min(15).max(3000),
  requirements: z.array(z.string().trim().min(1)).min(1),
  responsibilities: z.array(z.string().trim().min(1)).min(1),
  perks: z.array(z.string().trim().min(1)).optional().default([]),
  isActive: z.boolean().optional().default(true),
});

export const userRoleUpdateSchema = z.object({
  role: z.enum(['ADMIN', 'EDITOR', 'CLIENT']).optional(),
  isActive: z.boolean().optional(),
});

export const projectUpdateSchema = z.object({
  userId: z.string().trim().min(1),
  projectName: z.string().trim().min(2).max(150),
  status: z.enum(['DISCOVERY', 'IN_PROGRESS', 'REVIEW', 'DELIVERED', 'ON_HOLD']),
  milestone: z.string().trim().min(2).max(160),
  summary: z.string().trim().min(5).max(1500),
  progress: z.coerce.number().int().min(0).max(100).optional().default(0),
});

export const projectUpdatePatchSchema = z.object({
  projectName: z.string().trim().min(2).max(150).optional(),
  status: z.enum(['DISCOVERY', 'IN_PROGRESS', 'REVIEW', 'DELIVERED', 'ON_HOLD']).optional(),
  milestone: z.string().trim().min(2).max(160).optional(),
  summary: z.string().trim().min(5).max(1500).optional(),
  progress: z.coerce.number().int().min(0).max(100).optional(),
});

export const demoRequestSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required.').max(100),
  email: z.string().trim().email('Valid work email is required.').toLowerCase(),
  phone: z.string().trim().min(7, 'Valid phone number is required.').max(30),
  company: z.string().trim().max(120).optional().or(z.literal('')),
  product: z.string().trim().min(2, 'Please select a solution prototype.').max(140),
  teamSize: z.string().trim().max(60).optional().or(z.literal('')),
  preferredDate: z.string().trim().max(40).optional().or(z.literal('')),
  message: z.string().trim().max(2000).optional().or(z.literal('')),
  website_hp: z.string().max(0, 'Spam detected.').optional(),
});

export const demoPatchSchema = z.object({
  status: z.enum(['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED']).optional(),
  notes: z.string().trim().max(1500).optional(),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required.').max(128),
    newPassword: strongPassword,
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'New passwords do not match.',
    path: ['confirmPassword'],
  });

export const supportTicketSchema = z.object({
  subject: z.string().trim().min(4, 'Subject must be at least 4 characters.').max(160),
  category: z.enum(['TECHNICAL', 'BILLING', 'PROJECT_SCOPE', 'ACCOUNT', 'GENERAL']).default('TECHNICAL'),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).default('MEDIUM'),
  description: z.string().trim().min(15, 'Please provide at least 15 characters describing your request.').max(4000),
});

export const supportReplySchema = z.object({
  message: z.string().trim().min(2, 'Reply cannot be empty.').max(3000),
});

export const supportPatchSchema = z.object({
  status: z.enum(['OPEN', 'IN_PROGRESS', 'WAITING_CLIENT', 'RESOLVED', 'CLOSED']).optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
  adminNotes: z.string().trim().max(2000).optional().nullable(),
});

export const clientDocumentMetaSchema = z.object({
  userId: z.string().trim().optional(),
  projectName: z.string().trim().min(2, 'Project name is required.').max(140),
  title: z.string().trim().min(2, 'Document title is required.').max(160),
  category: z
    .enum(['PROPOSAL', 'CONTRACT', 'ARCHITECTURE', 'INVOICE', 'DELIVERABLE', 'OTHER'])
    .default('DELIVERABLE'),
  notes: z.string().trim().max(1000).optional().or(z.literal('')),
});

export const testimonialSchema = z.object({
  authorName: z.string().trim().min(2, 'Author name is required.').max(100),
  authorRole: z.string().trim().min(2, 'Author role is required.').max(100),
  company: z.string().trim().min(1, 'Company name is required.').max(120),
  quote: z.string().trim().min(10, 'Quote must be at least 10 characters.').max(1200),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  avatarUrl: z.string().trim().max(300).optional().nullable(),
  isPublished: z.boolean().optional().default(true),
  order: z.coerce.number().int().min(0).max(999).optional().default(0),
});

export const mediaMetaSchema = z.object({
  title: z.string().trim().min(1, 'Image title is required.').max(160),
  altText: z.string().trim().max(240).optional().default(''),
  category: z.enum(['GENERAL', 'HERO', 'PORTFOLIO', 'BLOG', 'TEAM', 'BRAND']).default('GENERAL'),
});
