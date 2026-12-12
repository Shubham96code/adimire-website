import mongoose, { Schema, Model } from 'mongoose';

export interface IMongoUser {
  prismaId: string;
  email: string;
  passwordHash: string;
  name: string;
  role: 'ADMIN' | 'EDITOR' | 'CLIENT';
  phone?: string | null;
  company?: string | null;
  jobTitle?: string | null;
  bio?: string | null;
  emailVerified: boolean;
  isActive: boolean;
}

const UserSchema = new Schema<IMongoUser>(
  {
    prismaId: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, enum: ['ADMIN', 'EDITOR', 'CLIENT'], default: 'CLIENT', index: true },
    phone: { type: String, default: null },
    company: { type: String, default: null },
    jobTitle: { type: String, default: null },
    bio: { type: String, default: null },
    emailVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const LeadSchema = new Schema(
  {
    prismaId: { type: String, required: true, unique: true, index: true },
    userPrismaId: { type: String, default: null, index: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, index: true },
    phone: { type: String, default: null },
    company: { type: String, default: null },
    service: { type: String, required: true },
    budget: { type: String, default: null },
    message: { type: String, required: true },
    source: { type: String, default: 'contact_form' },
    status: {
      type: String,
      enum: ['NEW', 'CONTACTED', 'IN_DISCUSSION', 'PROPOSAL_SENT', 'WON', 'CLOSED'],
      default: 'NEW',
      index: true,
    },
    notes: { type: String, default: null },
  },
  { timestamps: true }
);

const ProjectUpdateSchema = new Schema(
  {
    prismaId: { type: String, required: true, unique: true, index: true },
    userPrismaId: { type: String, required: true, index: true },
    projectName: { type: String, required: true },
    status: {
      type: String,
      enum: ['DISCOVERY', 'IN_PROGRESS', 'REVIEW', 'DELIVERED', 'ON_HOLD'],
      default: 'IN_PROGRESS',
    },
    milestone: { type: String, required: true },
    summary: { type: String, required: true },
    progress: { type: Number, min: 0, max: 100, default: 0 },
    updatedBy: { type: String, default: 'Admin' },
  },
  { timestamps: true }
);

const ClientDocumentSchema = new Schema(
  {
    prismaId: { type: String, required: true, unique: true, index: true },
    userPrismaId: { type: String, required: true, index: true },
    projectName: { type: String, required: true },
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ['PROPOSAL', 'CONTRACT', 'ARCHITECTURE', 'INVOICE', 'DELIVERABLE', 'OTHER'],
      default: 'DELIVERABLE',
    },
    fileName: { type: String, required: true },
    storedFileName: { type: String, required: true },
    mimeType: { type: String, required: true },
    fileSize: { type: Number, required: true },
    uploadedBy: { type: String, required: true },
    uploadedByRole: { type: String, enum: ['ADMIN', 'CLIENT'], default: 'ADMIN' },
    notes: { type: String, default: null },
  },
  { timestamps: true }
);

const SupportReplySubSchema = new Schema(
  {
    prismaId: { type: String, required: true },
    authorId: { type: String, required: true },
    authorName: { type: String, required: true },
    authorRole: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const SupportTicketSchema = new Schema(
  {
    prismaId: { type: String, required: true, unique: true, index: true },
    userPrismaId: { type: String, required: true, index: true },
    subject: { type: String, required: true },
    category: {
      type: String,
      enum: ['TECHNICAL', 'BILLING', 'PROJECT_SCOPE', 'ACCOUNT', 'GENERAL'],
      default: 'TECHNICAL',
    },
    priority: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH', 'URGENT'], default: 'MEDIUM' },
    status: {
      type: String,
      enum: ['OPEN', 'IN_PROGRESS', 'WAITING_CLIENT', 'RESOLVED', 'CLOSED'],
      default: 'OPEN',
      index: true,
    },
    description: { type: String, required: true },
    adminNotes: { type: String, default: null },
    replies: { type: [SupportReplySubSchema], default: [] },
  },
  { timestamps: true }
);

const CareerOpeningSchema = new Schema(
  {
    prismaId: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    department: { type: String, required: true },
    location: { type: String, required: true },
    type: { type: String, enum: ['FULL_TIME', 'INTERNSHIP', 'CONTRACT'], default: 'FULL_TIME' },
    experience: { type: String, required: true },
    description: { type: String, required: true },
    requirements: { type: [String], default: [] },
    responsibilities: { type: [String], default: [] },
    perks: { type: [String], default: [] },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const JobApplicationSchema = new Schema(
  {
    prismaId: { type: String, required: true, unique: true, index: true },
    careerPrismaId: { type: String, required: true, index: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    portfolioUrl: { type: String, default: null },
    resumeFileName: { type: String, default: null },
    resumeFilePath: { type: String, default: null },
    resumeMimeType: { type: String, default: null },
    resumeSize: { type: Number, default: null },
    coverLetter: { type: String, default: null },
    status: {
      type: String,
      enum: ['PENDING', 'REVIEWING', 'INTERVIEW', 'ACCEPTED', 'REJECTED'],
      default: 'PENDING',
    },
    notes: { type: String, default: null },
  },
  { timestamps: true }
);

const BlogPostSchema = new Schema(
  {
    prismaId: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, default: 'Adimire Engineering Team' },
    readTime: { type: String, default: '5 min read' },
    category: { type: String, required: true },
    tags: { type: [String], default: [] },
    isPublished: { type: Boolean, default: true },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const DemoRequestSchema = new Schema(
  {
    prismaId: { type: String, required: true, unique: true, index: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: null },
    company: { type: String, default: null },
    product: { type: String, required: true },
    teamSize: { type: String, default: null },
    preferredDate: { type: String, default: null },
    message: { type: String, default: null },
    status: { type: String, enum: ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'], default: 'PENDING' },
    notes: { type: String, default: null },
  },
  { timestamps: true }
);

const AuditLogSchema = new Schema(
  {
    prismaId: { type: String, required: true, unique: true, index: true },
    action: { type: String, required: true },
    entity: { type: String, required: true },
    entityId: { type: String, default: null },
    performedBy: { type: String, default: 'Admin' },
    details: { type: String, default: null },
  },
  { timestamps: true }
);

function getOrCreateModel<T>(name: string, schema: Schema<T>): Model<T> {
  return (mongoose.models[name] as Model<T>) || mongoose.model<T>(name, schema);
}

export const UserModel = getOrCreateModel('AdimireUser', UserSchema);
export const LeadModel = getOrCreateModel('AdimireLead', LeadSchema);
export const ProjectUpdateModel = getOrCreateModel('AdimireProjectUpdate', ProjectUpdateSchema);
export const ClientDocumentModel = getOrCreateModel('AdimireClientDocument', ClientDocumentSchema);
export const SupportTicketModel = getOrCreateModel('AdimireSupportTicket', SupportTicketSchema);
export const CareerOpeningModel = getOrCreateModel('AdimireCareerOpening', CareerOpeningSchema);
export const JobApplicationModel = getOrCreateModel('AdimireJobApplication', JobApplicationSchema);
export const BlogPostModel = getOrCreateModel('AdimireBlogPost', BlogPostSchema);
export const DemoRequestModel = getOrCreateModel('AdimireDemoRequest', DemoRequestSchema);
export const AuditLogModel = getOrCreateModel('AdimireAuditLog', AuditLogSchema);
