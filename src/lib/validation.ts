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
});
