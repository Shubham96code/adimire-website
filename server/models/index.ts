import mongoose, { Schema, Model } from 'mongoose';

function applyIdTransform(schema: Schema) {
  const transform = (_doc: unknown, ret: Record<string, unknown>) => {
    if (ret._id !== undefined) {
      ret.id = String(ret._id);
      delete ret._id;
    }
    delete ret.__v;
    return ret;
  };
  schema.set('toJSON', { virtuals: true, transform });
  schema.set('toObject', { virtuals: true, transform });
}

const UserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, enum: ['ADMIN', 'EDITOR', 'CLIENT'], default: 'CLIENT', index: true },
    phone: { type: String, default: null },
    company: { type: String, default: null },
    jobTitle: { type: String, default: null },
    bio: { type: String, default: null },
    avatarUrl: { type: String, default: null },
    emailVerified: { type: Boolean, default: false },
    emailVerifiedAt: { type: Date, default: null },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);
applyIdTransform(UserSchema);

const VerificationTokenSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
    usedAt: { type: Date, default: null },
  },
  { timestamps: true }
);
applyIdTransform(VerificationTokenSchema);

const PasswordResetTokenSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
    usedAt: { type: Date, default: null },
  },
  { timestamps: true }
);
applyIdTransform(PasswordResetTokenSchema);

const ProjectUpdateSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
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
applyIdTransform(ProjectUpdateSchema);

const ClientDocumentSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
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
applyIdTransform(ClientDocumentSchema);

const SupportReplySubSchema = new Schema(
  {
    authorId: { type: String, required: true },
    authorName: { type: String, required: true },
    authorRole: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: false }
);
applyIdTransform(SupportReplySubSchema);

const SupportTicketSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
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
applyIdTransform(SupportTicketSchema);

const ServiceSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    tagline: { type: String, default: null },
    category: { type: String, required: true },
    shortDesc: { type: String, required: true },
    fullDesc: { type: String, required: true },
    icon: { type: String, required: true },
    layoutVariant: { type: String, default: 'standard' },
    features: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    businessProblems: { type: [Schema.Types.Mixed], default: [] },
    approachSteps: { type: [Schema.Types.Mixed], default: [] },
    techStack: { type: [String], default: [] },
    processSteps: { type: [Schema.Types.Mixed], default: [] },
    useCases: { type: [Schema.Types.Mixed], default: [] },
    faqs: { type: [Schema.Types.Mixed], default: [] },
    pricingGuide: { type: String, default: null },
    isFeatured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);
applyIdTransform(ServiceSchema);

const ProductSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    tagline: { type: String, required: true },
    category: { type: String, required: true },
    overview: { type: String, required: true },
    features: { type: [Schema.Types.Mixed], default: [] },
    techStack: { type: [String], default: [] },
    metrics: { type: [Schema.Types.Mixed], default: [] },
    status: { type: String, default: 'PROTOTYPE' },
    priority: { type: Number, default: 1 },
    isFeatured: { type: Boolean, default: false },
    demoUrl: { type: String, default: null },
  },
  { timestamps: true }
);
applyIdTransform(ProductSchema);

const IndustrySchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    icon: { type: String, required: true },
    headline: { type: String, required: true },
    description: { type: String, required: true },
    challenges: { type: [String], default: [] },
    solutions: { type: [String], default: [] },
    keyBenefits: { type: [String], default: [] },
    stats: { type: [Schema.Types.Mixed], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);
applyIdTransform(IndustrySchema);

const ProjectSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    clientName: { type: String, required: true },
    projectType: { type: String, default: 'INTERNAL_PROTOTYPE' },
    status: { type: String, default: 'PROTOTYPE' },
    category: { type: String, required: true },
    industry: { type: String, required: true },
    description: { type: String, required: true },
    challenge: { type: String, required: true },
    solution: { type: String, required: true },
    results: { type: [String], default: [] },
    techStack: { type: [String], default: [] },
    screenshots: { type: [String], default: [] },
    liveUrl: { type: String, default: null },
    isFeatured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);
applyIdTransform(ProjectSchema);

const LeadActivitySubSchema = new Schema(
  {
    action: { type: String, required: true },
    notes: { type: String, default: null },
    performedBy: { type: String, default: 'System' },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: false }
);
applyIdTransform(LeadActivitySubSchema);

const LeadSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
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
    assignedTo: { type: String, default: null },
    notes: { type: String, default: null },
    activities: { type: [LeadActivitySubSchema], default: [] },
  },
  { timestamps: true }
);
applyIdTransform(LeadSchema);

const DemoRequestSchema = new Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: null },
    company: { type: String, default: null },
    product: { type: String, required: true },
    teamSize: { type: String, default: null },
    preferredDate: { type: String, default: null },
    message: { type: String, default: null },
    status: {
      type: String,
      enum: ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'],
      default: 'PENDING',
    },
    notes: { type: String, default: null },
  },
  { timestamps: true }
);
applyIdTransform(DemoRequestSchema);

const BlogPostSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: { type: String, default: '/images/cloud-technology.webp' },
    author: { type: String, default: 'Adimire Engineering Team' },
    readTime: { type: String, default: '5 min read' },
    tags: { type: [String], default: [] },
    category: { type: String, required: true },
    isPublished: { type: Boolean, default: true },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);
applyIdTransform(BlogPostSchema);

const CareerOpeningSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    department: { type: String, required: true },
    location: { type: String, default: 'Narhe, Pune / Hybrid' },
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
applyIdTransform(CareerOpeningSchema);

const JobApplicationSchema = new Schema(
  {
    careerId: { type: Schema.Types.ObjectId, ref: 'CareerOpening', required: true, index: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    portfolioUrl: { type: String, default: null },
    resumeText: { type: String, default: null },
    resumeFileName: { type: String, default: null },
    resumeFilePath: { type: String, default: null },
    resumeMimeType: { type: String, default: null },
    resumeSize: { type: Number, default: null },
    coverLetter: { type: String, default: null },
    status: {
      type: String,
      enum: ['PENDING', 'REVIEWING', 'INTERVIEW', 'ACCEPTED', 'REJECTED'],
      default: 'PENDING',
      index: true,
    },
    notes: { type: String, default: null },
  },
  { timestamps: true }
);
applyIdTransform(JobApplicationSchema);

const AuditLogSchema = new Schema(
  {
    action: { type: String, required: true },
    entity: { type: String, required: true },
    entityId: { type: String, default: null },
    performedBy: { type: String, default: 'Admin' },
    details: { type: String, default: null },
  },
  { timestamps: true }
);
applyIdTransform(AuditLogSchema);

const SiteSettingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    value: { type: String, required: true },
  },
  { timestamps: true }
);
applyIdTransform(SiteSettingSchema);

const TestimonialSchema = new Schema(
  {
    authorName: { type: String, required: true, trim: true },
    authorRole: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    quote: { type: String, required: true, trim: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    avatarUrl: { type: String, default: null },
    isPublished: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);
applyIdTransform(TestimonialSchema);

const MediaAssetSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    altText: { type: String, default: '' },
    category: {
      type: String,
      enum: ['GENERAL', 'HERO', 'PORTFOLIO', 'BLOG', 'TEAM', 'BRAND'],
      default: 'GENERAL',
      index: true,
    },
    fileName: { type: String, required: true },
    mimeType: { type: String, required: true },
    fileSize: { type: Number, required: true },
    data: { type: Buffer, required: true },
    uploadedBy: { type: String, required: true },
  },
  { timestamps: true }
);
applyIdTransform(MediaAssetSchema);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function modelOf(name: string, schema: Schema): Model<any> {
  return mongoose.models[name] || mongoose.model(name, schema);
}

export const UserModel = modelOf('User', UserSchema);
export const VerificationTokenModel = modelOf('VerificationToken', VerificationTokenSchema);
export const PasswordResetTokenModel = modelOf('PasswordResetToken', PasswordResetTokenSchema);
export const ProjectUpdateModel = modelOf('ProjectUpdate', ProjectUpdateSchema);
export const ClientDocumentModel = modelOf('ClientDocument', ClientDocumentSchema);
export const SupportTicketModel = modelOf('SupportTicket', SupportTicketSchema);
export const ServiceModel = modelOf('Service', ServiceSchema);
export const ProductModel = modelOf('Product', ProductSchema);
export const IndustryModel = modelOf('Industry', IndustrySchema);
export const ProjectModel = modelOf('Project', ProjectSchema);
export const LeadModel = modelOf('Lead', LeadSchema);
export const DemoRequestModel = modelOf('DemoRequest', DemoRequestSchema);
export const BlogPostModel = modelOf('BlogPost', BlogPostSchema);
export const CareerOpeningModel = modelOf('CareerOpening', CareerOpeningSchema);
export const JobApplicationModel = modelOf('JobApplication', JobApplicationSchema);
export const AuditLogModel = modelOf('AuditLog', AuditLogSchema);
export const SiteSettingModel = modelOf('SiteSetting', SiteSettingSchema);
export const TestimonialModel = modelOf('Testimonial', TestimonialSchema);
export const MediaAssetModel = modelOf('MediaAsset', MediaAssetSchema);
