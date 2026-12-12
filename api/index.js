"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// server/app.ts
var app_exports = {};
__export(app_exports, {
  default: () => app_default
});
module.exports = __toCommonJS(app_exports);
var import_express13 = __toESM(require("express"));
var import_cors = __toESM(require("cors"));
var import_cookie_parser = __toESM(require("cookie-parser"));
var import_helmet = __toESM(require("helmet"));

// server/config/db.ts
var import_mongoose2 = __toESM(require("mongoose"));

// server/seed.ts
var import_config = require("dotenv/config");
var import_bcryptjs = __toESM(require("bcryptjs"));

// server/models/index.ts
var import_mongoose = __toESM(require("mongoose"));
function applyIdTransform(schema) {
  const transform = (_doc, ret) => {
    if (ret._id !== void 0) {
      ret.id = String(ret._id);
      delete ret._id;
    }
    delete ret.__v;
    return ret;
  };
  schema.set("toJSON", { virtuals: true, transform });
  schema.set("toObject", { virtuals: true, transform });
}
var UserSchema = new import_mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, enum: ["ADMIN", "EDITOR", "CLIENT"], default: "CLIENT", index: true },
    phone: { type: String, default: null },
    company: { type: String, default: null },
    jobTitle: { type: String, default: null },
    bio: { type: String, default: null },
    avatarUrl: { type: String, default: null },
    emailVerified: { type: Boolean, default: false },
    emailVerifiedAt: { type: Date, default: null },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);
applyIdTransform(UserSchema);
var VerificationTokenSchema = new import_mongoose.Schema(
  {
    userId: { type: import_mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
    usedAt: { type: Date, default: null }
  },
  { timestamps: true }
);
applyIdTransform(VerificationTokenSchema);
var PasswordResetTokenSchema = new import_mongoose.Schema(
  {
    userId: { type: import_mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
    usedAt: { type: Date, default: null }
  },
  { timestamps: true }
);
applyIdTransform(PasswordResetTokenSchema);
var ProjectUpdateSchema = new import_mongoose.Schema(
  {
    userId: { type: import_mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    projectName: { type: String, required: true },
    status: {
      type: String,
      enum: ["DISCOVERY", "IN_PROGRESS", "REVIEW", "DELIVERED", "ON_HOLD"],
      default: "IN_PROGRESS"
    },
    milestone: { type: String, required: true },
    summary: { type: String, required: true },
    progress: { type: Number, min: 0, max: 100, default: 0 },
    updatedBy: { type: String, default: "Admin" }
  },
  { timestamps: true }
);
applyIdTransform(ProjectUpdateSchema);
var ClientDocumentSchema = new import_mongoose.Schema(
  {
    userId: { type: import_mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    projectName: { type: String, required: true },
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ["PROPOSAL", "CONTRACT", "ARCHITECTURE", "INVOICE", "DELIVERABLE", "OTHER"],
      default: "DELIVERABLE"
    },
    fileName: { type: String, required: true },
    storedFileName: { type: String, required: true },
    mimeType: { type: String, required: true },
    fileSize: { type: Number, required: true },
    uploadedBy: { type: String, required: true },
    uploadedByRole: { type: String, enum: ["ADMIN", "CLIENT"], default: "ADMIN" },
    notes: { type: String, default: null }
  },
  { timestamps: true }
);
applyIdTransform(ClientDocumentSchema);
var SupportReplySubSchema = new import_mongoose.Schema(
  {
    authorId: { type: String, required: true },
    authorName: { type: String, required: true },
    authorRole: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  },
  { timestamps: false }
);
applyIdTransform(SupportReplySubSchema);
var SupportTicketSchema = new import_mongoose.Schema(
  {
    userId: { type: import_mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    subject: { type: String, required: true },
    category: {
      type: String,
      enum: ["TECHNICAL", "BILLING", "PROJECT_SCOPE", "ACCOUNT", "GENERAL"],
      default: "TECHNICAL"
    },
    priority: { type: String, enum: ["LOW", "MEDIUM", "HIGH", "URGENT"], default: "MEDIUM" },
    status: {
      type: String,
      enum: ["OPEN", "IN_PROGRESS", "WAITING_CLIENT", "RESOLVED", "CLOSED"],
      default: "OPEN",
      index: true
    },
    description: { type: String, required: true },
    adminNotes: { type: String, default: null },
    replies: { type: [SupportReplySubSchema], default: [] }
  },
  { timestamps: true }
);
applyIdTransform(SupportTicketSchema);
var ServiceSchema = new import_mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    tagline: { type: String, default: null },
    category: { type: String, required: true },
    shortDesc: { type: String, required: true },
    fullDesc: { type: String, required: true },
    icon: { type: String, required: true },
    layoutVariant: { type: String, default: "standard" },
    features: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    businessProblems: { type: [import_mongoose.Schema.Types.Mixed], default: [] },
    approachSteps: { type: [import_mongoose.Schema.Types.Mixed], default: [] },
    techStack: { type: [String], default: [] },
    processSteps: { type: [import_mongoose.Schema.Types.Mixed], default: [] },
    useCases: { type: [import_mongoose.Schema.Types.Mixed], default: [] },
    faqs: { type: [import_mongoose.Schema.Types.Mixed], default: [] },
    pricingGuide: { type: String, default: null },
    isFeatured: { type: Boolean, default: false },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);
applyIdTransform(ServiceSchema);
var ProductSchema = new import_mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    tagline: { type: String, required: true },
    category: { type: String, required: true },
    overview: { type: String, required: true },
    features: { type: [import_mongoose.Schema.Types.Mixed], default: [] },
    techStack: { type: [String], default: [] },
    metrics: { type: [import_mongoose.Schema.Types.Mixed], default: [] },
    status: { type: String, default: "PROTOTYPE" },
    priority: { type: Number, default: 1 },
    isFeatured: { type: Boolean, default: false },
    demoUrl: { type: String, default: null }
  },
  { timestamps: true }
);
applyIdTransform(ProductSchema);
var IndustrySchema = new import_mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    icon: { type: String, required: true },
    headline: { type: String, required: true },
    description: { type: String, required: true },
    challenges: { type: [String], default: [] },
    solutions: { type: [String], default: [] },
    keyBenefits: { type: [String], default: [] },
    stats: { type: [import_mongoose.Schema.Types.Mixed], default: [] },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);
applyIdTransform(IndustrySchema);
var ProjectSchema = new import_mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    clientName: { type: String, required: true },
    projectType: { type: String, default: "INTERNAL_PROTOTYPE" },
    status: { type: String, default: "PROTOTYPE" },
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
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);
applyIdTransform(ProjectSchema);
var LeadActivitySubSchema = new import_mongoose.Schema(
  {
    action: { type: String, required: true },
    notes: { type: String, default: null },
    performedBy: { type: String, default: "System" },
    createdAt: { type: Date, default: Date.now }
  },
  { timestamps: false }
);
applyIdTransform(LeadActivitySubSchema);
var LeadSchema = new import_mongoose.Schema(
  {
    userId: { type: import_mongoose.Schema.Types.ObjectId, ref: "User", default: null, index: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    phone: { type: String, default: null },
    company: { type: String, default: null },
    service: { type: String, required: true },
    budget: { type: String, default: null },
    message: { type: String, required: true },
    source: { type: String, default: "contact_form" },
    status: {
      type: String,
      enum: ["NEW", "CONTACTED", "IN_DISCUSSION", "PROPOSAL_SENT", "WON", "CLOSED"],
      default: "NEW",
      index: true
    },
    assignedTo: { type: String, default: null },
    notes: { type: String, default: null },
    activities: { type: [LeadActivitySubSchema], default: [] }
  },
  { timestamps: true }
);
applyIdTransform(LeadSchema);
var DemoRequestSchema = new import_mongoose.Schema(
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
      enum: ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"],
      default: "PENDING"
    },
    notes: { type: String, default: null }
  },
  { timestamps: true }
);
applyIdTransform(DemoRequestSchema);
var BlogPostSchema = new import_mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: { type: String, default: "/images/cloud-technology.webp" },
    author: { type: String, default: "Adimire Engineering Team" },
    readTime: { type: String, default: "5 min read" },
    tags: { type: [String], default: [] },
    category: { type: String, required: true },
    isPublished: { type: Boolean, default: true },
    publishedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);
applyIdTransform(BlogPostSchema);
var CareerOpeningSchema = new import_mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    department: { type: String, required: true },
    location: { type: String, default: "Narhe, Pune / Hybrid" },
    type: { type: String, enum: ["FULL_TIME", "INTERNSHIP", "CONTRACT"], default: "FULL_TIME" },
    experience: { type: String, required: true },
    description: { type: String, required: true },
    requirements: { type: [String], default: [] },
    responsibilities: { type: [String], default: [] },
    perks: { type: [String], default: [] },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);
applyIdTransform(CareerOpeningSchema);
var JobApplicationSchema = new import_mongoose.Schema(
  {
    careerId: { type: import_mongoose.Schema.Types.ObjectId, ref: "CareerOpening", required: true, index: true },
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
      enum: ["PENDING", "REVIEWING", "INTERVIEW", "ACCEPTED", "REJECTED"],
      default: "PENDING",
      index: true
    },
    notes: { type: String, default: null }
  },
  { timestamps: true }
);
applyIdTransform(JobApplicationSchema);
var AuditLogSchema = new import_mongoose.Schema(
  {
    action: { type: String, required: true },
    entity: { type: String, required: true },
    entityId: { type: String, default: null },
    performedBy: { type: String, default: "Admin" },
    details: { type: String, default: null }
  },
  { timestamps: true }
);
applyIdTransform(AuditLogSchema);
var SiteSettingSchema = new import_mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    value: { type: String, required: true }
  },
  { timestamps: true }
);
applyIdTransform(SiteSettingSchema);
var TestimonialSchema = new import_mongoose.Schema(
  {
    authorName: { type: String, required: true, trim: true },
    authorRole: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    quote: { type: String, required: true, trim: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    avatarUrl: { type: String, default: null },
    isPublished: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);
applyIdTransform(TestimonialSchema);
var MediaAssetSchema = new import_mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    altText: { type: String, default: "" },
    category: {
      type: String,
      enum: ["GENERAL", "HERO", "PORTFOLIO", "BLOG", "TEAM", "BRAND"],
      default: "GENERAL",
      index: true
    },
    fileName: { type: String, required: true },
    mimeType: { type: String, required: true },
    fileSize: { type: Number, required: true },
    data: { type: Buffer, required: true },
    uploadedBy: { type: String, required: true }
  },
  { timestamps: true }
);
applyIdTransform(MediaAssetSchema);
function modelOf(name, schema) {
  return import_mongoose.default.models[name] || import_mongoose.default.model(name, schema);
}
var UserModel = modelOf("User", UserSchema);
var VerificationTokenModel = modelOf("VerificationToken", VerificationTokenSchema);
var PasswordResetTokenModel = modelOf("PasswordResetToken", PasswordResetTokenSchema);
var ProjectUpdateModel = modelOf("ProjectUpdate", ProjectUpdateSchema);
var ClientDocumentModel = modelOf("ClientDocument", ClientDocumentSchema);
var SupportTicketModel = modelOf("SupportTicket", SupportTicketSchema);
var ServiceModel = modelOf("Service", ServiceSchema);
var ProductModel = modelOf("Product", ProductSchema);
var IndustryModel = modelOf("Industry", IndustrySchema);
var ProjectModel = modelOf("Project", ProjectSchema);
var LeadModel = modelOf("Lead", LeadSchema);
var DemoRequestModel = modelOf("DemoRequest", DemoRequestSchema);
var BlogPostModel = modelOf("BlogPost", BlogPostSchema);
var CareerOpeningModel = modelOf("CareerOpening", CareerOpeningSchema);
var JobApplicationModel = modelOf("JobApplication", JobApplicationSchema);
var AuditLogModel = modelOf("AuditLog", AuditLogSchema);
var SiteSettingModel = modelOf("SiteSetting", SiteSettingSchema);
var TestimonialModel = modelOf("Testimonial", TestimonialSchema);
var MediaAssetModel = modelOf("MediaAsset", MediaAssetSchema);

// server/data/seed-data.ts
var SEED_SERVICES = [
  {
    "slug": "web-development",
    "title": "Web Development",
    "tagline": "Fast, resilient web platforms engineered with modern App Router architecture",
    "category": "Core Engineering",
    "shortDesc": "High-speed, SEO-ready web applications, corporate platforms, and headless commerce storefronts engineered on Next.js, TypeScript, and Edge CDN delivery.",
    "fullDesc": "We architect production web platforms designed for clarity, accessibility, and fast loading across desktop and mobile networks. Every route is engineered cleanly with typed APIs, validated inputs, and semantic markup.",
    "icon": "Globe",
    "layoutVariant": "web-split",
    "features": [
      "Next.js App Router Architecture with Server Components",
      "Zod Client & Server Validation",
      "Structured JSON-LD Metadata, Sitemap & Robots.txt",
      "Accessible Semantic HTML with Responsive Fluid Layouts"
    ],
    "deliverables": [
      "Production Next.js & TypeScript Repository",
      "Relational Database Schema & Seed Scripts",
      "CMS & Inquiry Management Workflows",
      "Vercel / Cloud Deployment Configuration"
    ],
    "businessProblems": [
      {
        "title": "Slow Monolithic Themes",
        "desc": "Heavy bundles hurt search rankings and mobile conversions."
      },
      {
        "title": "Hardcoded Marketing Pages",
        "desc": "Non-technical editors need safe CMS workflows without editing source code."
      },
      {
        "title": "Unvalidated Lead Pipelines",
        "desc": "Contact submissions need server validation and reliable persistence."
      }
    ],
    "approachSteps": [
      {
        "title": "Server-First Architecture",
        "desc": "Deliver crisp HTML quickly with Server Components and targeted caching."
      },
      {
        "title": "Strict Type Contracts",
        "desc": "Validate every form and API payload end to end with TypeScript and Zod."
      }
    ],
    "techStack": [
      "Next.js 14",
      "TypeScript",
      "React 18",
      "Tailwind CSS",
      "Prisma ORM",
      "PostgreSQL"
    ],
    "processSteps": [
      {
        "phase": "01",
        "title": "Information Architecture",
        "desc": "Define routes, metadata, and user journeys."
      },
      {
        "phase": "02",
        "title": "UI System & Components",
        "desc": "Build accessible design tokens and responsive layouts."
      },
      {
        "phase": "03",
        "title": "Backend Integration",
        "desc": "Wire validated APIs, RBAC, and database models."
      },
      {
        "phase": "04",
        "title": "Optimization & Release",
        "desc": "Verify Core Web Vitals, SEO, and security headers."
      }
    ],
    "useCases": [
      {
        "title": "Enterprise Corporate Flagships",
        "desc": "Multi-page digital headquarters with insights, careers, and client portals."
      },
      {
        "title": "Headless Commerce Storefronts",
        "desc": "Clean product discovery, cart workflows, and ERP inventory integration."
      }
    ],
    "faqs": [
      {
        "question": "Can internal editors update site content?",
        "answer": "Yes, authorized Editors and Admins manage blogs and portfolio entries directly via the dashboard."
      }
    ],
    "pricingGuide": "Scoped by milestone & architecture requirements",
    "isFeatured": true,
    "order": 1
  },
  {
    "slug": "mobile-app-development",
    "title": "Mobile App Development",
    "tagline": "Reliable cross-platform iOS & Android applications built for real-world connectivity",
    "category": "Mobile Engineering",
    "shortDesc": "Intuitive iOS and Android mobile experiences built with React Native and Flutter, featuring local persistence, biometric security, and clean API synchronization.",
    "fullDesc": "We engineer cross-platform mobile applications that operate smoothly even under constrained cellular coverage, combining offline-first caching with clean REST APIs.",
    "icon": "Smartphone",
    "layoutVariant": "mobile-showcase",
    "features": [
      "Cross-platform React Native & Flutter architecture",
      "Offline-first SQLite local persistence & sync queues",
      "Secure OS Keychain / Keystore token handling",
      "Push notifications & deep-link routing"
    ],
    "deliverables": [
      "iOS & Android Application Source Code",
      "Signed Build Configurations & Store Checklists",
      "Unified Backend API Contracts"
    ],
    "businessProblems": [
      {
        "title": "Network Drop Failures",
        "desc": "Field apps must persist unsynced actions safely in low-coverage zones."
      },
      {
        "title": "Dual Codebase Overhead",
        "desc": "Separate iOS/Android silos double engineering maintenance."
      }
    ],
    "approachSteps": [
      {
        "title": "Offline-First Sync Engine",
        "desc": "Queue actions locally and reconcile seamlessly on reconnect."
      },
      {
        "title": "Shared API Contracts",
        "desc": "Synchronize mobile and web portals against one database."
      }
    ],
    "techStack": [
      "React Native",
      "Flutter",
      "TypeScript",
      "SQLite",
      "REST / GraphQL",
      "Firebase"
    ],
    "processSteps": [
      {
        "phase": "01",
        "title": "Field Journey Mapping",
        "desc": "Identify connectivity limits and core daily workflows."
      },
      {
        "phase": "02",
        "title": "Prototype & UX Validation",
        "desc": "Verify thumb-zone ergonomics before engineering."
      },
      {
        "phase": "03",
        "title": "App & API Development",
        "desc": "Build offline storage, auth flows, and native integrations."
      },
      {
        "phase": "04",
        "title": "Device QA & Publishing",
        "desc": "Test across screen form factors and release cleanly."
      }
    ],
    "useCases": [
      {
        "title": "Field Collection & AgriTech Apps",
        "desc": "Streamlined produce listing and route tracking on rural networks."
      },
      {
        "title": "Hospital & Property Companions",
        "desc": "Queue alerts, site visit check-ins, and status notifications."
      }
    ],
    "faqs": [
      {
        "question": "Can mobile and web share one backend?",
        "answer": "Yes, both clients communicate with the same authenticated API and PostgreSQL database."
      }
    ],
    "pricingGuide": "Scoped by platform complexity & offline requirements",
    "isFeatured": true,
    "order": 2
  },
  {
    "slug": "ai-ml",
    "title": "AI & Machine Learning",
    "tagline": "Pragmatic AI workflows, retrieval pipelines, and human-supervised automation",
    "category": "Intelligent Systems",
    "shortDesc": "Production-focused LLM integrations, Retrieval-Augmented Generation (RAG), document extraction, and decision-support workflows with strict privacy boundaries.",
    "fullDesc": "We build grounded RAG pipelines, structured schema extractors, and human-reviewed automation tools that accelerate real business workflows cleanly.",
    "icon": "Cpu",
    "layoutVariant": "ai-pipeline",
    "features": [
      "Citation-grounded Retrieval-Augmented Generation (RAG)",
      "Deterministic Zod / Pydantic JSON output validation",
      "Human-in-the-loop review queues & audit trails",
      "PII redaction & server-only API key isolation"
    ],
    "deliverables": [
      "Containerized AI Service or API Routes",
      "Vector Indexing & Document Ingestion Pipeline",
      "Evaluation Dataset & Fallback Safeguards"
    ],
    "businessProblems": [
      {
        "title": "Manual Document Extraction",
        "desc": "Staff spend hours transcribing structured fields from PDFs and forms."
      },
      {
        "title": "Ungrounded Hallucinations",
        "desc": "Generic chat wrappers invent policies without document citations."
      }
    ],
    "approachSteps": [
      {
        "title": "Citation Grounding",
        "desc": "Retrieve verified context chunks before generating responses."
      },
      {
        "title": "Human Approval Gates",
        "desc": "Keep humans in control of critical operational actions."
      }
    ],
    "techStack": [
      "Python",
      "FastAPI",
      "TypeScript",
      "pgvector",
      "LangChain",
      "Docker"
    ],
    "processSteps": [
      {
        "phase": "01",
        "title": "Workflow Audit",
        "desc": "Target high-leverage bottlenecks."
      },
      {
        "phase": "02",
        "title": "Data Hygiene & Vector Index",
        "desc": "Prepare sanitized document stores."
      },
      {
        "phase": "03",
        "title": "Benchmark & Guardrails",
        "desc": "Test edge cases and schema accuracy."
      },
      {
        "phase": "04",
        "title": "Monitored Integration",
        "desc": "Deploy with quotas and human overrides."
      }
    ],
    "useCases": [
      {
        "title": "Inquiry Triage Assistance",
        "desc": "Summarize technical briefs cleanly for engineering review."
      },
      {
        "title": "Structured PDF Extraction",
        "desc": "Parse structured entities into review queues."
      }
    ],
    "faqs": [
      {
        "question": "How do you keep company data private?",
        "answer": "Credentials stay server-side, PII filters run pre-inference, and open-weight self-hosted options remain supported."
      }
    ],
    "pricingGuide": "Scoped by workflow integration & evaluation depth",
    "isFeatured": true,
    "order": 3
  },
  {
    "slug": "cloud-computing",
    "title": "Cloud Computing",
    "tagline": "Resilient cloud architectures, managed databases, and right-sized infrastructure",
    "category": "Cloud & Infrastructure",
    "shortDesc": "Scalable cloud architectures across AWS, GCP, Supabase, and Vercel designed for predictable cost, high availability, and encrypted data persistence.",
    "fullDesc": "We design clean cloud topologies isolating public stateless compute from private relational databases, object storage, and encrypted secrets.",
    "icon": "Cloud",
    "layoutVariant": "cloud-topology",
    "features": [
      "Infrastructure as Code with Terraform modules",
      "Managed PostgreSQL pooling & scheduled snapshots",
      "Private object storage with signed downloads",
      "Least-privilege IAM & TLS 1.3 security defaults"
    ],
    "deliverables": [
      "Architecture Blueprint & IaC Configuration",
      "Database Migration & Backup Verification SOP",
      "Environment Secret Isolation Checklist"
    ],
    "businessProblems": [
      {
        "title": "Single-Point-of-Failure Hosting",
        "desc": "Unreproducible server setups break during traffic surges or upgrades."
      },
      {
        "title": "Escalating Idle Spend",
        "desc": "Over-sized instances burn monthly budgets unnecessarily."
      }
    ],
    "approachSteps": [
      {
        "title": "Stateless + Managed Persistence",
        "desc": "Pair edge compute with durable cloud databases."
      },
      {
        "title": "Least-Privilege Policies",
        "desc": "Keep service-role keys strictly inside server runtimes."
      }
    ],
    "techStack": [
      "AWS",
      "Google Cloud",
      "Vercel Edge",
      "Supabase PostgreSQL",
      "Terraform",
      "Cloudflare"
    ],
    "processSteps": [
      {
        "phase": "01",
        "title": "Workload Assessment",
        "desc": "Review traffic, data growth, and compliance boundaries."
      },
      {
        "phase": "02",
        "title": "Topology Design",
        "desc": "Specify VPC, CDN, storage, and database tiers."
      },
      {
        "phase": "03",
        "title": "Automated Provisioning",
        "desc": "Apply IaC configurations and verify backups."
      },
      {
        "phase": "04",
        "title": "Security & Handover",
        "desc": "Audit access keys and document runbooks."
      }
    ],
    "useCases": [
      {
        "title": "Prototype-to-Postgres Migrations",
        "desc": "Move early SQLite MVPs cleanly onto pooled PostgreSQL."
      },
      {
        "title": "Protected Document Vaults",
        "desc": "Authenticated download endpoints for resumes and client files."
      }
    ],
    "faqs": [
      {
        "question": "Do we keep full ownership of cloud accounts?",
        "answer": "Yes\u2014everything deploys directly into your company cloud accounts."
      }
    ],
    "pricingGuide": "Scoped by infrastructure complexity & SLA scope",
    "isFeatured": true,
    "order": 4
  },
  {
    "slug": "devops",
    "title": "DevOps & Automation",
    "tagline": "Automated CI/CD pipelines, container orchestration, and observable releases",
    "category": "Cloud & Infrastructure",
    "shortDesc": "Streamlined GitHub Actions workflows, Docker containerization, automated test gates, preview deployments, and proactive production monitoring.",
    "fullDesc": "We turn fragile manual deployments into automated, verifiable pipelines with branch previews, type checks, security audits, and instant rollbacks.",
    "icon": "Server",
    "layoutVariant": "devops-matrix",
    "features": [
      "GitHub Actions CI checks (TSC, Lint, Build, Test)",
      "Multi-stage Docker & Kubernetes configurations",
      "Isolated branch preview environments",
      "Structured health telemetry & audit logs"
    ],
    "deliverables": [
      "CI/CD Workflow Definitions",
      "Containerization & Compose Blueprints",
      "Incident Response & Rollback Checklist"
    ],
    "businessProblems": [
      {
        "title": "Manual Server Deployments",
        "desc": "Hand-running build commands causes downtime and drift."
      },
      {
        "title": "Undetected Regressions",
        "desc": "Missing automated checks allow broken changes into production."
      }
    ],
    "approachSteps": [
      {
        "title": "Automated Gatekeeping",
        "desc": "Validate builds before merging to protected main branches."
      },
      {
        "title": "Atomic Rollbacks",
        "desc": "Maintain immutable artifacts for immediate recovery."
      }
    ],
    "techStack": [
      "GitHub Actions",
      "Docker",
      "Kubernetes",
      "Vercel CI/CD",
      "Prometheus",
      "Nginx"
    ],
    "processSteps": [
      {
        "phase": "01",
        "title": "Pipeline Audit",
        "desc": "Spot manual friction in current release flows."
      },
      {
        "phase": "02",
        "title": "CI Test Gates",
        "desc": "Automate type checks, linting, and production builds."
      },
      {
        "phase": "03",
        "title": "Preview Workflows",
        "desc": "Enable per-branch testing before merge."
      },
      {
        "phase": "04",
        "title": "Observability Setup",
        "desc": "Monitor runtime health cleanly."
      }
    ],
    "useCases": [
      {
        "title": "Next.js GitHub-to-Vercel Flows",
        "desc": "Clean branching, protected production domains, and automated checks."
      },
      {
        "title": "Dockerized API Stacks",
        "desc": "Consistent runtime containers across local and cloud hosts."
      }
    ],
    "faqs": [
      {
        "question": "Do you modify existing production domains during pipeline setup?",
        "answer": "Never without explicit confirmation\u2014we preserve existing domains and remote Git history."
      }
    ],
    "pricingGuide": "Scoped by repository count & deployment targets",
    "isFeatured": false,
    "order": 5
  },
  {
    "slug": "saas-development",
    "title": "SaaS Development",
    "tagline": "Multi-tenant software products built for subscriptions, RBAC, and rapid iteration",
    "category": "Product Engineering",
    "shortDesc": "End-to-end engineering of B2B and vertical SaaS products featuring multi-tenant isolation, role-based access control, billing architecture, and client portals.",
    "fullDesc": "We design multi-tenant software products with disciplined modular monoliths, PostgreSQL Row Level Security, role-based admin/client dashboards, and audit trails.",
    "icon": "Layers",
    "layoutVariant": "saas-multi-tenant",
    "features": [
      "Multi-tenant PostgreSQL Row Level Security (RLS)",
      "Hierarchical RBAC (Admin, Editor, Client)",
      "Audit trail tracking & server validation",
      "Client self-service dashboards & Admin consoles"
    ],
    "deliverables": [
      "Full-Stack SaaS Codebase & Database Migrations",
      "Authenticated Client Portal & Admin Console",
      "RBAC Policy & Tenant Security Guide"
    ],
    "businessProblems": [
      {
        "title": "Tenant Data Exposure",
        "desc": "Missing row-level checks leak private inquiries between organizations."
      },
      {
        "title": "Premature Microservice Sprawl",
        "desc": "Over-fragmented backends stall early product velocity."
      }
    ],
    "approachSteps": [
      {
        "title": "Modular Monolith Core",
        "desc": "Deliver ACID data integrity and clear domain module boundaries."
      },
      {
        "title": "Defense-in-Depth RBAC",
        "desc": "Verify identity and role on middleware, API handlers, and database."
      }
    ],
    "techStack": [
      "Next.js",
      "PostgreSQL",
      "Supabase RLS",
      "Prisma ORM",
      "TypeScript",
      "Redis"
    ],
    "processSteps": [
      {
        "phase": "01",
        "title": "Tenant Modeling",
        "desc": "Architect data isolation and role boundaries."
      },
      {
        "phase": "02",
        "title": "Authentication & Verification",
        "desc": "Implement signup, reset, and session protection."
      },
      {
        "phase": "03",
        "title": "Workspace Interfaces",
        "desc": "Build clean admin and client portals."
      },
      {
        "phase": "04",
        "title": "Pilot Launch",
        "desc": "Deploy and gather real stakeholder feedback."
      }
    ],
    "useCases": [
      {
        "title": "Real Estate SaaS Accelerators (PropSpace\u2122)",
        "desc": "Unified builder, broker, and buyer pipelines."
      },
      {
        "title": "Operations & Client Portals (CoreSync\u2122)",
        "desc": "Centralized inquiries, milestone tracking, and content control."
      }
    ],
    "faqs": [
      {
        "question": "Can users modify their own permissions?",
        "answer": "Never. Role updates require server-verified Admin authorization and cannot be escalated from client profiles."
      }
    ],
    "pricingGuide": "Scoped by MVP / multi-tenant module roadmap",
    "isFeatured": true,
    "order": 6
  },
  {
    "slug": "ui-ux-design",
    "title": "UI/UX Design",
    "tagline": "Editorial interfaces, clear information hierarchy, and disciplined design systems",
    "category": "Design & Experience",
    "shortDesc": "Human-centered product design, interactive Figma prototypes, responsive design tokens, and subtle motion choreography inspired by international engineering standards.",
    "fullDesc": "We craft light-first editorial interfaces pairing crisp whitespace, deep navy authority, electric-blue accents, and accessible component systems that engineers can implement accurately.",
    "icon": "Palette",
    "layoutVariant": "ux-craft",
    "features": [
      "Tokenized Figma & Tailwind CSS design systems",
      "Crisp light interfaces with subtle glass accents",
      "WCAG-conscious contrast & keyboard navigation",
      "Selective 3D WebGL with reduced-motion fallbacks"
    ],
    "deliverables": [
      "Figma Component Kit & Interactive Prototypes",
      "Synchronized Tailwind Design Tokens",
      "Accessibility & Responsive Layout Spec"
    ],
    "businessProblems": [
      {
        "title": "Visual Clutter",
        "desc": "Unstructured cards and heavy gradients obscure key actions."
      },
      {
        "title": "Design-Code Mismatch",
        "desc": "Ad-hoc styling drifts away from system standards."
      }
    ],
    "approachSteps": [
      {
        "title": "Hierarchy Through Whitespace",
        "desc": "Let typography and clear structure guide user focus."
      },
      {
        "title": "Systematized Tokens",
        "desc": "Keep colors, shadows, and radii uniform across every route."
      }
    ],
    "techStack": [
      "Figma",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "React Three Fiber",
      "WCAG AA"
    ],
    "processSteps": [
      {
        "phase": "01",
        "title": "Journey Audit",
        "desc": "Streamline navigation and reduce form friction."
      },
      {
        "phase": "02",
        "title": "Wireframes & Grids",
        "desc": "Structure desktop and mobile layouts cleanly."
      },
      {
        "phase": "03",
        "title": "Visual Tokens & 3D Craft",
        "desc": "Apply palette, typography, and micro-interactions."
      },
      {
        "phase": "04",
        "title": "Production Polish",
        "desc": "Verify design fidelity directly in code."
      }
    ],
    "useCases": [
      {
        "title": "International B2B Portals",
        "desc": "High-trust interfaces inspired by Apple, Stripe, Linear, and Vercel quality."
      },
      {
        "title": "Complex Admin & Client Workspaces",
        "desc": "Scannable tables and uncluttered editing forms."
      }
    ],
    "faqs": [
      {
        "question": "Do 3D visuals slow down mobile phones?",
        "answer": "No\u2014mobile and reduced-motion devices receive clean static architectural graphics automatically."
      }
    ],
    "pricingGuide": "Scoped by screen count & design system depth",
    "isFeatured": true,
    "order": 7
  },
  {
    "slug": "custom-software",
    "title": "Custom Software",
    "tagline": "Tailored internal systems, workflow automation, and full-ownership architectures",
    "category": "Core Engineering",
    "shortDesc": "Bespoke web, API, and operational software built specifically around your organization\u2019s domain rules, legacy integrations, and data security needs.",
    "fullDesc": "We replace fragmented spreadsheets and inflexible tools with clean, full-ownership software tailored specifically to your workflows, permissions, and audit requirements.",
    "icon": "Code2",
    "layoutVariant": "custom-blueprint",
    "features": [
      "Domain-driven relational schemas & typed APIs",
      "Granular Admin / Editor / Client authorization",
      "Validated file handling & activity audit logs",
      "Zero proprietary runtime lock-in"
    ],
    "deliverables": [
      "Client-Owned TypeScript & SQL Repository",
      "Entity Relationship Diagram & API Docs",
      "Operational Handover & Admin Training Guide"
    ],
    "businessProblems": [
      {
        "title": "Spreadsheet Version Chaos",
        "desc": "Teams lose visibility when key records circulate offline."
      },
      {
        "title": "Ill-Fitting Off-the-Shelf Tools",
        "desc": "Generic software forces awkward workarounds on specialized teams."
      }
    ],
    "approachSteps": [
      {
        "title": "Domain Alignment First",
        "desc": "Model entities cleanly around how your team actually works."
      },
      {
        "title": "Maintainable Standards",
        "desc": "Write clean modular TypeScript and documented SQL schemas."
      }
    ],
    "techStack": [
      "TypeScript",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Prisma ORM",
      "Docker"
    ],
    "processSteps": [
      {
        "phase": "01",
        "title": "Specification Workshop",
        "desc": "Clarify roles, edge cases, and integration boundaries."
      },
      {
        "phase": "02",
        "title": "Architecture & Schema",
        "desc": "Lock relational models and API validation contracts."
      },
      {
        "phase": "03",
        "title": "Sprint Delivery",
        "desc": "Ship reviewed milestones continuously."
      },
      {
        "phase": "04",
        "title": "Handover",
        "desc": "Transfer repository ownership and documentation."
      }
    ],
    "useCases": [
      {
        "title": "Internal Approvals & Ops Portals",
        "desc": "Unified dashboards replacing disparate spreadsheets."
      },
      {
        "title": "Customer Inquiry & Milestone Portals",
        "desc": "Authenticated portals connecting clients directly with project updates."
      }
    ],
    "faqs": [
      {
        "question": "How do clients track progress?",
        "answer": "Through milestone updates visible inside the Client Dashboard and regular staging previews."
      }
    ],
    "pricingGuide": "Scoped after technical discovery workshop",
    "isFeatured": true,
    "order": 8
  }
];
var SEED_PRODUCTS = [
  {
    "slug": "real-estate-management",
    "name": "Adimire PropSpace\u2122",
    "tagline": "Real Estate Listings, Inquiry CRM & Project Pipeline Prototype",
    "category": "PropTech Prototype",
    "overview": "An internal real estate operating system prototype designed for property developers and brokerage teams, unifying searchable unit catalogs, multi-role agent access, and milestone tracking.",
    "features": [
      {
        "title": "Interactive Floorplan Explorer",
        "desc": "Browse tower layouts, unit specs, and inquiry availability in a spatial browser view.",
        "icon": "Layers"
      },
      {
        "title": "Agent & Inquiry CRM Pipeline",
        "desc": "Structured lead assignment, follow-up timelines, and site-visit tracking.",
        "icon": "Users"
      },
      {
        "title": "Builder Milestone Tracking",
        "desc": "Digital demand documentation and installment schedule templates.",
        "icon": "CreditCard"
      },
      {
        "title": "Document Compliance Vault",
        "desc": "Centralized storage for allotment drafts and verification records.",
        "icon": "FileCheck"
      }
    ],
    "techStack": [
      "Next.js",
      "PostgreSQL",
      "Three.js",
      "Prisma",
      "Tailwind CSS"
    ],
    "metrics": [
      {
        "label": "Maturity",
        "value": "Internal Prototype"
      },
      {
        "label": "Architecture",
        "value": "Multi-Role RBAC"
      },
      {
        "label": "Interface",
        "value": "3D + Responsive Web"
      },
      {
        "label": "Deployment",
        "value": "Cloud / Custom"
      }
    ],
    "status": "PROTOTYPE",
    "priority": 1,
    "isFeatured": true,
    "demoUrl": "/demo?product=real-estate-management"
  },
  {
    "slug": "farmer-connect-platform",
    "name": "Adimire KisanSetu\u2122",
    "tagline": "Agricultural Produce Marketplace & Logistics Concept",
    "category": "AgriTech Prototype",
    "overview": "A mobile-ready marketplace prototype engineered to connect agricultural producers directly with bulk buyers, incorporating transparent price boards and scheduled collection logistics.",
    "features": [
      {
        "title": "Farmgate Lot Publishing",
        "desc": "Simple produce lot entry with quantity, harvest timing, and quality notes.",
        "icon": "ShoppingBag"
      },
      {
        "title": "Regional Price Board",
        "desc": "Structured commodity price feed design for clearer buyer-seller discovery.",
        "icon": "TrendingUp"
      },
      {
        "title": "Escrow Workflow Concept",
        "desc": "Milestone-based settlement blueprint before cargo dispatch.",
        "icon": "ShieldCheck"
      },
      {
        "title": "Logistics Coordination",
        "desc": "Shared haulage scheduling and cold-storage hub matching.",
        "icon": "Truck"
      }
    ],
    "techStack": [
      "React Native",
      "Next.js",
      "PostgreSQL",
      "Node.js"
    ],
    "metrics": [
      {
        "label": "Maturity",
        "value": "Internal Prototype"
      },
      {
        "label": "Network Mode",
        "value": "Offline-Resilient"
      },
      {
        "label": "Localization",
        "value": "Multilingual Ready"
      },
      {
        "label": "Customization",
        "value": "Open API"
      }
    ],
    "status": "PROTOTYPE",
    "priority": 1,
    "isFeatured": true,
    "demoUrl": "/demo?product=farmer-connect-platform"
  },
  {
    "slug": "hospital-management-system",
    "name": "Adimire MedPulse\u2122",
    "tagline": "Clinical Records, OPD Queue & Ward Workflow System Concept",
    "category": "HealthTech Concept",
    "overview": "A role-segmented hospital and clinic software architecture unifying outpatient scheduling, longitudinal electronic records, pharmacy inventory workflows, and audit trails.",
    "features": [
      {
        "title": "Electronic Health Record Schema",
        "desc": "Structured visit history, prescriptions, lab notes, and allergy flags.",
        "icon": "Activity"
      },
      {
        "title": "OPD Scheduling & Queue Display",
        "desc": "Appointment token generation and doctor roster coordination.",
        "icon": "Calendar"
      },
      {
        "title": "Ward & Bed Availability View",
        "desc": "Real-time occupancy overview with nursing handover notes.",
        "icon": "Bed"
      },
      {
        "title": "Pharmacy Stock & Billing Workflow",
        "desc": "Batch expiry tracking synchronized cleanly with consultation orders.",
        "icon": "Package"
      }
    ],
    "techStack": [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "RBAC",
      "Docker"
    ],
    "metrics": [
      {
        "label": "Maturity",
        "value": "Concept Platform"
      },
      {
        "label": "Standards Focus",
        "value": "HL7 / ABDM Ready"
      },
      {
        "label": "Access Control",
        "value": "Strict RBAC + Audit"
      },
      {
        "label": "Hosting",
        "value": "On-Prem or VPC"
      }
    ],
    "status": "IN_DEVELOPMENT",
    "priority": 2,
    "isFeatured": true,
    "demoUrl": "/demo?product=hospital-management-system"
  },
  {
    "slug": "commercial-ecommerce",
    "name": "Adimire CommerceCraft\u2122",
    "tagline": "Headless Storefront & Multi-Vendor Reference Architecture",
    "category": "Commerce Architecture",
    "overview": "A fast headless digital storefront architecture featuring filtered catalog search, multi-warehouse stock synchronization, and structured checkout validation.",
    "features": [
      {
        "title": "Sub-Second Product Discovery",
        "desc": "Server-rendered catalog filters optimized for search and mobile.",
        "icon": "ShoppingBag"
      },
      {
        "title": "Inventory & Variant Engine",
        "desc": "Track SKUs, stock reservations, and vendor dispatch queues.",
        "icon": "Boxes"
      },
      {
        "title": "Flexible Payment Integrations",
        "desc": "Modular gateway adapters for Razorpay, Stripe, and UPI flows.",
        "icon": "CreditCard"
      },
      {
        "title": "Editorial Storefront CMS",
        "desc": "Publish seasonal collections and lookbooks directly from the console.",
        "icon": "Sparkles"
      }
    ],
    "techStack": [
      "Next.js App Router",
      "PostgreSQL",
      "Tailwind CSS",
      "Zod"
    ],
    "metrics": [
      {
        "label": "Maturity",
        "value": "Reference Build"
      },
      {
        "label": "Rendering",
        "value": "SSR + Edge Cache"
      },
      {
        "label": "Extensibility",
        "value": "Modular Adapters"
      },
      {
        "label": "SEO",
        "value": "Structured Schema"
      }
    ],
    "status": "ACTIVE",
    "priority": 2,
    "isFeatured": true,
    "demoUrl": "/demo?product=commercial-ecommerce"
  },
  {
    "slug": "restaurant-billing-pos",
    "name": "Adimire DineFlow\u2122",
    "tagline": "Hospitality Table QR & Kitchen Ticket Workflow Prototype",
    "category": "Hospitality Concept",
    "overview": "A modular restaurant POS and Kitchen Display workflow prototype supporting table QR browsing, live ticket routing, and recipe inventory tracking.",
    "features": [
      {
        "title": "Touch POS & Split Checks",
        "desc": "Fast order entry with offline queue resilience during network drops.",
        "icon": "Zap"
      },
      {
        "title": "QR Table Menu Flow",
        "desc": "Browser-based menu customization routing straight to kitchen stations.",
        "icon": "QrCode"
      },
      {
        "title": "Kitchen Display Routing",
        "desc": "Station-separated preparation boards for kitchen and beverage bars.",
        "icon": "Utensils"
      },
      {
        "title": "Ingredient Stock Deduction",
        "desc": "Map menu recipes directly to raw inventory items.",
        "icon": "PieChart"
      }
    ],
    "techStack": [
      "React",
      "Node.js",
      "WebSockets",
      "SQLite / Postgres"
    ],
    "metrics": [
      {
        "label": "Maturity",
        "value": "Internal Prototype"
      },
      {
        "label": "Sync Layer",
        "value": "WebSockets"
      },
      {
        "label": "Resilience",
        "value": "Offline Queue"
      },
      {
        "label": "Footprint",
        "value": "Browser / Tablet"
      }
    ],
    "status": "PROTOTYPE",
    "priority": 3,
    "isFeatured": false,
    "demoUrl": "/demo?product=restaurant-billing-pos"
  },
  {
    "slug": "crm-erp-solutions",
    "name": "Adimire CoreSync\u2122",
    "tagline": "Modular Internal Operations, CRM & Milestone Portal",
    "category": "Enterprise Suite",
    "overview": "The modular operational core powering Adimire\u2019s internal admin workflows\u2014combining inquiry pipelines, client portal milestones, role permissions, and security audit logs.",
    "features": [
      {
        "title": "Inquiry & Pipeline Console",
        "desc": "Filter, assign, note, and update client inquiry lifecycles.",
        "icon": "BarChart3"
      },
      {
        "title": "RBAC & User Provisioning",
        "desc": "Strictly separated Admin, Editor, and Client permission scopes.",
        "icon": "ShieldCheck"
      },
      {
        "title": "Client Milestone Transparency",
        "desc": "Publish real-time project updates visible inside client dashboards.",
        "icon": "LayoutDashboard"
      },
      {
        "title": "Comprehensive Audit Trail",
        "desc": "Track authentication events, role changes, and record updates.",
        "icon": "FileCheck"
      }
    ],
    "techStack": [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Zod"
    ],
    "metrics": [
      {
        "label": "Maturity",
        "value": "Active Core"
      },
      {
        "label": "Authorization",
        "value": "3-Tier RBAC + RLS"
      },
      {
        "label": "Compliance",
        "value": "Audit Logged"
      },
      {
        "label": "Customization",
        "value": "Domain Modular"
      }
    ],
    "status": "ACTIVE",
    "priority": 2,
    "isFeatured": true,
    "demoUrl": "/demo?product=crm-erp-solutions"
  },
  {
    "slug": "society-management-software",
    "name": "Adimire ResidentOS\u2122",
    "tagline": "Residential Community Portal & Facility Workflow Prototype",
    "category": "PropTech Concept",
    "overview": "A community portal architecture organizing visitor check-ins, recurring maintenance invoice schedules, amenity reservations, and resident maintenance tickets.",
    "features": [
      {
        "title": "Digital Visitor Check-In",
        "desc": "Structured gate authorization and resident notification workflow.",
        "icon": "ShieldCheck"
      },
      {
        "title": "Maintenance Billing Engine",
        "desc": "Automated monthly dues calculation and payment receipt history.",
        "icon": "Receipt"
      },
      {
        "title": "Facility Slot Booking",
        "desc": "Calendar reservation system for shared community spaces.",
        "icon": "Key"
      },
      {
        "title": "Ticket & Noticeboard Portal",
        "desc": "Track repair requests and committee announcements transparently.",
        "icon": "Wrench"
      }
    ],
    "techStack": [
      "Next.js",
      "React Native",
      "PostgreSQL",
      "RBAC"
    ],
    "metrics": [
      {
        "label": "Maturity",
        "value": "Concept Blueprint"
      },
      {
        "label": "Multi-Role",
        "value": "Committee / Resident"
      },
      {
        "label": "Portals",
        "value": "Web + Mobile"
      },
      {
        "label": "Architecture",
        "value": "Tenant Scoped"
      }
    ],
    "status": "PROTOTYPE",
    "priority": 3,
    "isFeatured": false,
    "demoUrl": "/demo?product=society-management-software"
  }
];
var SEED_INDUSTRIES = [
  {
    "slug": "real-estate",
    "name": "Real Estate & Infrastructure",
    "icon": "Building2",
    "headline": "Spatial Listings, Broker CRM & Construction Milestone Portals",
    "description": "Digital architecture tailored for property developers and brokerages\u2014unifying floorplan visualization, lead follow-ups, and structured buyer communication.",
    "challenges": [
      "Fragmented inquiries split across listing portals and spreadsheets",
      "Manual payment schedule tracking across construction phases",
      "Outdated brochure PDFs that fail remote buyers"
    ],
    "solutions": [
      "Centralized multi-source lead capture with structured status pipelines",
      "Interactive web unit explorers with 3D spatial layouts",
      "Dedicated buyer portals for milestone schedules and documents"
    ],
    "keyBenefits": [
      "Clean single source of truth for unit availability",
      "Faster remote buyer walkthroughs via interactive web views",
      "Audit-logged document and inquiry history"
    ],
    "stats": [
      {
        "label": "Accelerator",
        "value": "PropSpace\u2122"
      },
      {
        "label": "Focus",
        "value": "3D + Broker CRM"
      }
    ],
    "order": 1
  },
  {
    "slug": "agriculture",
    "name": "Agriculture & Agri-Business",
    "icon": "Sprout",
    "headline": "Accessible Producer Platforms & Supply Chain Coordination",
    "description": "Offline-resilient mobile and web software bridging agricultural producers, collection hubs, and institutional procurement teams.",
    "challenges": [
      "Unreliable cellular bandwidth in rural agricultural zones",
      "Fragmented coordination between harvest lots and transport",
      "Complex interfaces unsuitable for field conditions"
    ],
    "solutions": [
      "Offline-queued mobile apps with clean regional UI patterns",
      "Transparent lot listing and scheduled haulage aggregation",
      "Structured settlement status tracking from pickup to payout"
    ],
    "keyBenefits": [
      "Usable workflows even during intermittent connectivity",
      "Clearer procurement coordination across collection hubs",
      "Accessible multilingual-ready UI foundations"
    ],
    "stats": [
      {
        "label": "Accelerator",
        "value": "KisanSetu\u2122"
      },
      {
        "label": "Focus",
        "value": "Offline Mobile"
      }
    ],
    "order": 2
  },
  {
    "slug": "healthcare",
    "name": "Healthcare & Life Sciences",
    "icon": "HeartPulse",
    "headline": "Role-Secured Clinical Portals & Scheduling Workflows",
    "description": "Structured clinical web systems emphasizing strict role-based authorization, audit logging, outpatient queuing, and interoperable data models.",
    "challenges": [
      "Disconnected appointment desks, diagnostics, and pharmacy systems",
      "High outpatient waiting room congestion without live queue visibility",
      "Strict confidentiality requirements around clinical records"
    ],
    "solutions": [
      "Role-scoped Electronic Health Record schemas with audit logs",
      "Digital OPD check-in tokens and appointment rosters",
      "Unified ward occupancy and pharmacy inventory modules"
    ],
    "keyBenefits": [
      "Granular clinician, pharmacist, and admin permission isolation",
      "Consistent longitudinal patient record layout",
      "Traceable access audit events across modules"
    ],
    "stats": [
      {
        "label": "Accelerator",
        "value": "MedPulse\u2122"
      },
      {
        "label": "Focus",
        "value": "RBAC + EHR"
      }
    ],
    "order": 3
  },
  {
    "slug": "retail",
    "name": "Retail & Headless Commerce",
    "icon": "ShoppingBag",
    "headline": "High-Speed Digital Storefronts & Multi-Warehouse Inventory",
    "description": "Modern Next.js storefronts and inventory synchronization services built for fast mobile browsing and clean checkout flows.",
    "challenges": [
      "Sluggish storefront templates driving mobile cart abandonment",
      "Inventory mismatches between physical branches and online stores",
      "Rigid monolithic checkout customization limits"
    ],
    "solutions": [
      "Server-rendered headless catalogs with fast filter URLs",
      "Real-time inventory ledger synchronization across branches",
      "Flexible payment and logistics webhook pipelines"
    ],
    "keyBenefits": [
      "Instant catalog navigation across mobile connections",
      "Unified stock accuracy between store and web",
      "Modular checkout adapters with zero platform lock-in"
    ],
    "stats": [
      {
        "label": "Accelerator",
        "value": "CommerceCraft\u2122"
      },
      {
        "label": "Focus",
        "value": "Headless Web"
      }
    ],
    "order": 4
  },
  {
    "slug": "hospitality",
    "name": "Hospitality & Food Service",
    "icon": "Utensils",
    "headline": "Cloud POS Workflows, QR Ordering & Kitchen Dispatch",
    "description": "Fast browser and tablet systems unifying front-of-house ordering, table QR menus, kitchen display routing, and recipe inventory.",
    "challenges": [
      "Peak-hour ordering bottlenecks between tables and kitchen",
      "Connectivity hiccups disrupting counter billing",
      "Manual ingredient stock reconciliation after service hours"
    ],
    "solutions": [
      "Low-latency POS views paired with offline transaction queues",
      "Browser-native table QR ordering flowing into KDS boards",
      "Automated ingredient deduction linked to menu recipes"
    ],
    "keyBenefits": [
      "Smoother communication between dining floor and kitchen",
      "Resilient counter billing during brief Wi-Fi drops",
      "Clearer raw material visibility for outlet managers"
    ],
    "stats": [
      {
        "label": "Accelerator",
        "value": "DineFlow\u2122"
      },
      {
        "label": "Focus",
        "value": "WebSockets POS"
      }
    ],
    "order": 5
  },
  {
    "slug": "education",
    "name": "Education & EdTech",
    "icon": "GraduationCap",
    "headline": "Interactive Learning Platforms & Institute Portals",
    "description": "Clean web portals supporting structured course delivery, assessment tracking, fee administration, and student-faculty workspaces.",
    "challenges": [
      "Dated LMS interfaces with poor mobile usability",
      "Fragmented attendance, fee receipts, and exam schedules",
      "Manual report compilation for administrative staff"
    ],
    "solutions": [
      "Modular curriculum, quiz, and assignment portals in Next.js",
      "Role-separated student, faculty, and registrar dashboards",
      "Structured receipt history and exportable academic records"
    ],
    "keyBenefits": [
      "Accessible study workspaces on desktop and mobile phones",
      "Centralized student records and administrative approvals",
      "Maintainable open-standard web architecture"
    ],
    "stats": [
      {
        "label": "Focus",
        "value": "LMS + Admin OS"
      },
      {
        "label": "Delivery",
        "value": "Custom Web"
      }
    ],
    "order": 6
  },
  {
    "slug": "finance",
    "name": "Finance & Enterprise Ops",
    "icon": "Landmark",
    "headline": "Security-First Portals, Audit Trails & Document Workflows",
    "description": "Role-protected operational portals, encrypted document handling, approval pipelines, and transparent customer dashboards.",
    "challenges": [
      "Sensitive onboarding documents exchanged over insecure email threads",
      "Weak authorization checks risking cross-client data access",
      "Lack of clear audit trails for compliance reviews"
    ],
    "solutions": [
      "Server-enforced RBAC with Row Level Security policies",
      "Validated file handling with authenticated download routes",
      "Comprehensive immutable audit logs for sensitive state changes"
    ],
    "keyBenefits": [
      "Strict client-by-client data isolation on server and database",
      "Clear milestone & inquiry status tracking for clients",
      "Reproducible TypeScript validation across every form"
    ],
    "stats": [
      {
        "label": "Accelerator",
        "value": "CoreSync\u2122"
      },
      {
        "label": "Focus",
        "value": "Zero-Trust RBAC"
      }
    ],
    "order": 7
  }
];
var SEED_PROJECTS = [
  {
    "slug": "propspace-real-estate-platform",
    "title": "PropSpace\u2122 \u2014 Spatial Real Estate & CRM Prototype",
    "clientName": "Adimire Ent \u2014 Internal Prototype",
    "projectType": "INTERNAL_PROTOTYPE",
    "status": "PROTOTYPE",
    "category": "SaaS Development & 3D WebGL",
    "industry": "Real Estate",
    "description": "An internal PropTech prototype built at Adimire Ent demonstrating interactive 3D architectural exploration, unit catalog filtering, and multi-role agent inquiry workflows.",
    "challenge": "Real estate developers often rely on static PDFs and disconnected spreadsheets, making unit availability unclear for distributed sales teams and remote buyers.",
    "solution": "Engineered a full-stack Next.js and Three.js prototype connecting interactive tower/floorplan previews directly to a role-scoped PostgreSQL inquiry CRM.",
    "results": [
      "Demonstrates multi-role separation (Developer Admin, Broker, Prospective Buyer)",
      "Integrates WebGL spatial preview panels with lightweight mobile fallbacks",
      "Validated lead routing and unit reservation state machine in Prisma"
    ],
    "techStack": [
      "Next.js",
      "Three.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS"
    ],
    "screenshots": [
      "/images/modern-architecture.webp",
      "/images/enterprise-partnership.webp"
    ],
    "liveUrl": "/solutions",
    "isFeatured": true,
    "order": 1
  },
  {
    "slug": "kisansetu-agritech-platform",
    "title": "KisanSetu\u2122 \u2014 Direct Agri-Supply Marketplace Prototype",
    "clientName": "Adimire Ent \u2014 Internal Prototype",
    "projectType": "INTERNAL_PROTOTYPE",
    "status": "PROTOTYPE",
    "category": "Mobile & Marketplace Architecture",
    "industry": "Agriculture",
    "description": "An internal AgriTech reference build modeling simplified produce lot publishing, regional price boards, and transport hub coordination tailored for low-bandwidth environments.",
    "challenge": "Standard urban e-commerce flows assume fast fiber connections and complex multi-step forms that break down in rural field operations.",
    "solution": "Designed a streamlined listing model backed by offline-friendly validation schemas, clear price indexing tables, and escrow state milestones.",
    "results": [
      "Compact data payloads engineered for intermittent cellular networks",
      "Clean workflow separating farmer listings, logistics scheduling, and bulk buyers",
      "Verified relational tracking of lot grades and pickup schedules"
    ],
    "techStack": [
      "React Native",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS"
    ],
    "screenshots": [
      "/images/logistics-industry.webp"
    ],
    "liveUrl": "/solutions",
    "isFeatured": true,
    "order": 2
  },
  {
    "slug": "medpulse-clinical-os",
    "title": "MedPulse\u2122 \u2014 Role-Secured Clinical Portal Concept",
    "clientName": "Adimire Ent \u2014 Concept Platform",
    "projectType": "CONCEPT_PLATFORM",
    "status": "IN_DEVELOPMENT",
    "category": "Healthcare & Security Architecture",
    "industry": "Healthcare",
    "description": "A security-focused healthcare administration concept modeling outpatient queue rosters, longitudinal clinical encounter logs, and strict role-based data boundaries.",
    "challenge": "Clinical software demands strict separation between receptionists, physicians, pharmacists, and administrators while keeping daily intake workflows fast.",
    "solution": "Structured a relational clinical schema paired with server-side RBAC enforcement, audit logging on sensitive reads/writes, and clear UI hierarchy.",
    "results": [
      "Models strict least-privilege RBAC across clinical and admin personas",
      "Includes immutable audit trail logging on record updates",
      "Clean OPD roster and medication stock synchronization schema"
    ],
    "techStack": [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Supabase RLS",
      "Prisma"
    ],
    "screenshots": [
      "/images/collaboration-meeting.webp"
    ],
    "liveUrl": "/solutions",
    "isFeatured": true,
    "order": 3
  },
  {
    "slug": "commercecraft-headless-storefront",
    "title": "CommerceCraft\u2122 \u2014 Headless Storefront Architecture",
    "clientName": "Adimire Ent \u2014 Reference Architecture",
    "projectType": "REFERENCE_ARCHITECTURE",
    "status": "LIVE_DEMO",
    "category": "Web Development & UI/UX Design",
    "industry": "Retail",
    "description": "A reference headless commerce implementation built to showcase sub-second Next.js Server Component catalog rendering, clean variant filtering, and payment adapter hooks.",
    "challenge": "Over-engineered monolithic e-commerce themes ship bloated JavaScript payloads and struggle to maintain crisp visual layouts across devices.",
    "solution": "Constructed an App Router storefront pairing Server Components with typed Zod cart validation, semantic SEO metadata, and edge-ready caching headers.",
    "results": [
      "Server-rendered catalog filters with clean URL query state",
      "Accessible responsive UI components designed on Figma tokens",
      "Modular checkout interface decoupled from specific payment vendors"
    ],
    "techStack": [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Zod",
      "PostgreSQL"
    ],
    "screenshots": [
      "/images/showcase-feature.webp"
    ],
    "liveUrl": "/products/commercial-ecommerce",
    "isFeatured": true,
    "order": 4
  },
  {
    "slug": "coresync-enterprise-erp",
    "title": "CoreSync\u2122 \u2014 Unified Operations & RBAC Portal",
    "clientName": "Adimire Ent \u2014 Internal Platform",
    "projectType": "INTERNAL_PROTOTYPE",
    "status": "LIVE_DEMO",
    "category": "SaaS & Custom Software",
    "industry": "Enterprise",
    "description": "The live operations portal powering Adimire\u2019s web platform\u2014demonstrating authenticated Client Dashboards, Admin/Editor RBAC consoles, inquiry pipelines, and audit logs.",
    "challenge": "Organizations need one secure workspace where external clients track inquiries and milestones while internal admins manage content, careers, and permissions safely.",
    "solution": "Implemented JWT + Supabase-ready RBAC middleware, PostgreSQL/Prisma models, Zod schema validation, and separate Client (`/dashboard`) and Admin (`/admin`) consoles.",
    "results": [
      "Enforces 3-tier role permissions (ADMIN, EDITOR, CLIENT) on the server",
      "Connects public inquiry and career forms directly to admin triage views",
      "Provides live database-backed client milestone updates"
    ],
    "techStack": [
      "Next.js 14",
      "Prisma ORM",
      "Jose JWT",
      "Bcrypt",
      "Zod",
      "Tailwind CSS"
    ],
    "screenshots": [
      "/images/enterprise-partnership.webp",
      "/images/team-engineering.webp"
    ],
    "liveUrl": "/login",
    "isFeatured": false,
    "order": 5
  },
  {
    "slug": "cloudops-observability-blueprint",
    "title": "CloudOps \u2014 Reproducible CI/CD & Cloud Blueprint",
    "clientName": "Adimire Ent \u2014 Reference Architecture",
    "projectType": "REFERENCE_ARCHITECTURE",
    "status": "PROTOTYPE",
    "category": "Cloud Computing & DevOps",
    "industry": "Technology",
    "description": "A standardized deployment and database portability architecture enabling clean transitions between zero-cost Vercel/SQLite prototypes and production Supabase PostgreSQL clusters.",
    "challenge": "Early-stage engineering teams frequently waste weeks migrating local prototypes onto cloud infrastructure with proper RLS security and automated checks.",
    "solution": "Engineered dual Prisma + Supabase PostgreSQL SQL migrations with Row Level Security, hardened Next.js security headers, and automated verification checks.",
    "results": [
      "Includes full 9-table Supabase PostgreSQL DDL and RLS policy scripts",
      "Supports zero-cost local/Vercel deployment alongside enterprise Postgres scale-up",
      "Enforces server-only service-role secret boundaries"
    ],
    "techStack": [
      "Supabase",
      "PostgreSQL",
      "Vercel",
      "Prisma",
      "GitHub Actions",
      "Docker"
    ],
    "screenshots": [
      "/images/cloud-technology.webp"
    ],
    "liveUrl": "/technology",
    "isFeatured": false,
    "order": 6
  }
];
var SEED_BLOGS = [
  {
    "slug": "architecting-modular-monoliths-for-fast-growing-platforms",
    "title": "Why the Modular Monolith Beats Microservices for Emerging Software Platforms",
    "excerpt": "A pragmatic architectural analysis of why clean TypeScript modules and shared ACID schemas accelerate delivery while lowering operational complexity.",
    "content": "Over-splitting a young software product into dozens of microservices often slows down small engineering teams with distributed debugging, network latency, and duplicated configuration.\n\nAt Adimire Ent, we advocate **The Modular Monolith First**.\n\n### Key Architectural Principles\n1. **Strict Domain Boundaries**: Authentication, Inquiries, Content CMS, and Careers expose clear TypeScript service interfaces rather than tangled cross-module imports.\n2. **ACID Transactional Integrity**: Related updates\u2014such as creating a user inquiry alongside an audit log entry\u2014execute atomically within one database engine.\n3. **Clean Extraction Later**: When a compute-heavy workload (such as document OCR or ML inference) genuinely demands independent scaling, clean module boundaries make extracting it straightforward.",
    "coverImage": "/images/cloud-technology.webp",
    "author": "Adimire Engineering Team",
    "readTime": "6 min read",
    "tags": [
      "Architecture",
      "TypeScript",
      "Prisma",
      "PostgreSQL"
    ],
    "category": "Engineering",
    "isPublished": true,
    "publishedAt": "2026-12-12T16:32:23.900Z",
    "daysAgo": 0
  },
  {
    "slug": "spatial-ui-and-performance-restraint-on-the-modern-web",
    "title": "3D WebGL with Discipline: Balancing Visual Craft and Core Web Vitals",
    "excerpt": "How to pair selective React Three Fiber scenes with strict DPR limits, lazy mounting, and reduced-motion fallbacks so premium design never hurts mobile speed.",
    "content": "Interactive WebGL elevates enterprise storytelling when used selectively to illustrate software topology, cloud layers, and data flow. However, unbounded 3D loops can drain laptop batteries and block mobile page interaction.\n\n### Our WebGL Engineering Checklist\n- **Capability Detection**: Automatically detect `prefers-reduced-motion`, smaller mobile viewports, and missing WebGL contexts to serve lightweight SVG/editorial fallbacks.\n- **Lazy Hydration**: Load Three.js bundles asynchronously with `next/dynamic({ ssr: false })` and render frames only when the canvas enters the viewport.\n- **Clamped Pixel Ratios**: Cap device pixel ratio at `[1, 1.5]` to keep frames smooth across Retina displays without unnecessary GPU fill-rate load.",
    "coverImage": "/images/modern-architecture.webp",
    "author": "Adimire Engineering Team",
    "readTime": "5 min read",
    "tags": [
      "Three.js",
      "WebGL",
      "Performance",
      "UI/UX"
    ],
    "category": "Design & UX",
    "isPublished": true,
    "publishedAt": "2026-12-09T16:32:23.900Z",
    "daysAgo": 3
  },
  {
    "slug": "server-enforced-rbac-and-row-level-security-in-nextjs",
    "title": "Defense in Depth: Implementing Server-Enforced RBAC and Row Level Security",
    "excerpt": "Why hiding buttons in React is never authorization\u2014and how edge middleware, server route checks, and PostgreSQL RLS protect multi-role applications.",
    "content": "Checking `user.role === 'ADMIN'` solely inside a frontend component only hides a button; anyone inspecting network traffic can still invoke unprotected API endpoints directly.\n\n### Three Mandatory Authorization Layers\n1. **Edge Route Guards**: Next.js middleware inspects verified JWT session claims before rendering protected `/admin` or `/dashboard` segments.\n2. **Server Handler Validation**: Every API handler re-queries fresh user state and enforces role permissions (never trusting client-submitted `role` fields on profile updates or signup).\n3. **Database Row Level Security (RLS)**: PostgreSQL policies guarantee that even direct query layers enforce tenant and user ownership boundaries.",
    "coverImage": "/images/enterprise-partnership.webp",
    "author": "Adimire Engineering Team",
    "readTime": "7 min read",
    "tags": [
      "Cybersecurity",
      "RBAC",
      "Next.js",
      "Supabase RLS"
    ],
    "category": "Security",
    "isPublished": true,
    "publishedAt": "2026-12-06T16:32:23.900Z",
    "daysAgo": 6
  },
  {
    "slug": "agritech-digitization-offline-first-patterns",
    "title": "Designing Offline-Resilient Mobile Workflows for Agricultural Networks",
    "excerpt": "Practical lessons in reducing form friction, validating inputs locally, and building dependable mobile tools for variable cellular connectivity.",
    "content": "Rural logistics and farmgate markets cannot assume uninterrupted high-speed connectivity. Software designed only for studio Wi-Fi breaks immediately in the field.\n\n### Field-First Mobile Design\n- **Local Queue Persistence**: Store form drafts and critical catalog reads in local SQLite storage before syncing securely over HTTPS when connectivity returns.\n- **Minimalist Screens**: Prioritize high-contrast typography, concise choices, and clear confirmation banners over dense desktop-ported tables.",
    "coverImage": "/images/logistics-industry.webp",
    "author": "Adimire Engineering Team",
    "readTime": "5 min read",
    "tags": [
      "Mobile UX",
      "Offline Sync",
      "AgriTech",
      "Architecture"
    ],
    "category": "Product Engineering",
    "isPublished": true,
    "publishedAt": "2026-12-02T16:32:23.900Z",
    "daysAgo": 10
  }
];
var SEED_CAREERS = [
  {
    "slug": "senior-full-stack-engineer",
    "title": "Full-Stack Software Engineer (Next.js & TypeScript)",
    "department": "Core Engineering",
    "location": "Narhe, Pune / Hybrid",
    "type": "FULL_TIME",
    "experience": "2\u20135 Years",
    "description": "Join our Narhe, Pune engineering team to design, build, and maintain full-stack Next.js, TypeScript, and PostgreSQL web platforms with clean security and testing practices.",
    "requirements": [
      "Strong hands-on proficiency in TypeScript, React 18, and Next.js App Router",
      "Experience designing relational schemas and APIs with Prisma and PostgreSQL",
      "Solid understanding of authentication, RBAC authorization, and input validation",
      "Familiarity with Tailwind CSS and accessible responsive frontend craft"
    ],
    "responsibilities": [
      "Build modular frontend pages, API routes, and administrative tools",
      "Participate in code reviews, type safety improvements, and performance testing",
      "Collaborate with designers and project stakeholders on clear technical specs"
    ],
    "perks": [
      "Direct architectural ownership on real web and SaaS engineering projects",
      "Structured code reviews and collaborative Pune workspace environment",
      "Transparent growth path aligned with project contributions"
    ],
    "isActive": true
  },
  {
    "slug": "ui-ux-product-designer",
    "title": "UI/UX & Digital Product Designer",
    "department": "Design & Experience",
    "location": "Narhe, Pune / Hybrid",
    "type": "FULL_TIME",
    "experience": "2\u20134 Years",
    "description": "Craft refined editorial interfaces, design systems, and clean dashboard workflows in Figma for client web applications and internal software suites.",
    "requirements": [
      "Portfolio showcasing clean, modern web applications and component systems in Figma",
      "Strong command of typography hierarchy, whitespace, and accessibility contrast",
      "Practical understanding of how Figma tokens map to Tailwind CSS"
    ],
    "responsibilities": [
      "Create wireframes, design tokens, and interactive prototypes for client & internal apps",
      "Partner closely with frontend engineers to maintain design precision in code",
      "Conduct usability walkthroughs and simplify complex multi-step user journeys"
    ],
    "perks": [
      "High-impact design ownership from discovery through shipped product",
      "Close collaboration with engineering teams",
      "Supportive studio environment in Narhe, Pune"
    ],
    "isActive": true
  },
  {
    "slug": "ai-ml-solutions-engineer",
    "title": "AI & Automation Software Engineer",
    "department": "Intelligent Systems",
    "location": "Narhe, Pune / Hybrid",
    "type": "FULL_TIME",
    "experience": "1\u20134 Years",
    "description": "Engineer grounded retrieval (RAG) workflows, structured document processing APIs, and safe LLM integrations backed by Python and TypeScript services.",
    "requirements": [
      "Experience building Python (FastAPI) or TypeScript backend services",
      "Practical understanding of embeddings, vector search, and structured JSON extraction",
      "Focus on validation guardrails, PII protection, and reliable error handling"
    ],
    "responsibilities": [
      "Design and integrate document indexing and retrieval pipelines cleanly into web apps",
      "Build evaluation test suites to benchmark output schema accuracy",
      "Maintain clear security and API cost boundaries across deployments"
    ],
    "perks": [
      "Focused applied engineering rather than hype-driven experimentation",
      "Opportunity to ship complete AI features into real web applications",
      "Collaborative team culture in Pune"
    ],
    "isActive": true
  },
  {
    "slug": "frontend-developer-intern",
    "title": "Frontend Development Intern (React & Next.js)",
    "department": "Engineering Internship",
    "location": "Narhe, Pune (On-Site / Hybrid)",
    "type": "INTERNSHIP",
    "experience": "Students & Recent Graduates",
    "description": "A structured training and project internship focused on practical React, TypeScript, Tailwind CSS, and Next.js development under senior developer mentorship. Note: Selection for future full-time roles is evaluated strictly on performance and open headcount; no PPO or placement guarantee is implied.",
    "requirements": [
      "Working fundamentals of HTML, CSS, JavaScript (ES6+), and React components",
      "Basic familiarity with Git version control and REST API consumption",
      "Willingness to write clean code, accept code review feedback, and learn systematically"
    ],
    "responsibilities": [
      "Implement responsive UI components and test cross-browser layout behavior",
      "Assist engineers with bug fixes, form validation, and documentation",
      "Participate in structured sprint standups and review sessions"
    ],
    "perks": [
      "Hands-on code review and guided mentorship on real software practices",
      "Exposure to TypeScript, Next.js App Router, Tailwind CSS, and Git workflows",
      "Official internship completion certificate upon successful term completion"
    ],
    "isActive": true
  },
  {
    "slug": "devops-cloud-engineer",
    "title": "Cloud & DevOps Engineer",
    "department": "Infrastructure",
    "location": "Narhe, Pune / Hybrid",
    "type": "FULL_TIME",
    "experience": "2\u20134 Years",
    "description": "Build and maintain reproducible CI/CD pipelines, Dockerized environments, PostgreSQL backups, and cloud deployment security across client applications.",
    "requirements": [
      "Experience configuring GitHub Actions, Docker containers, and reverse proxies (Nginx)",
      "Working knowledge of AWS/GCP/Vercel/Supabase deployment architectures",
      "Solid Linux fundamentals, TLS management, and database backup automation"
    ],
    "responsibilities": [
      "Maintain reliable CI build/test checks and deployment workflows",
      "Configure database backups, environment secret boundaries, and uptime checks",
      "Support engineering teams with clean container and cloud setups"
    ],
    "perks": [
      "Direct influence over infrastructure architecture and security practices",
      "Modern TypeScript & Postgres engineering stack",
      "Collaborative Pune office culture"
    ],
    "isActive": true
  }
];
var SEED_SETTINGS = [
  {
    "key": "site_title",
    "value": "Adimire Ent \u2014 Software Engineering, Cloud & AI Systems"
  },
  {
    "key": "site_tagline",
    "value": "Transforming Ideas Into Intelligent Digital Solutions"
  },
  {
    "key": "contact_email",
    "value": "hrd@adimire.com"
  },
  {
    "key": "contact_phone",
    "value": "+91 9766188988 / +91 9975960000"
  },
  {
    "key": "office_address",
    "value": "Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune \u2013 411041"
  },
  {
    "key": "website_url",
    "value": "https://www.adimire.com"
  },
  {
    "key": "meta_description",
    "value": "Adimire Ent is a Pune-based software engineering studio building custom web applications, mobile apps, AI workflows, cloud infrastructure, and SaaS platforms."
  },
  {
    "key": "announcement_banner",
    "value": "Adimire Ent \u2014 Web, Mobile, AI, Cloud & Custom Software Engineering from Narhe, Pune."
  }
];

// server/seed.ts
function shouldSeedDemoAccounts() {
  return process.env.NODE_ENV !== "production" && (process.env.NODE_ENV === "test" || process.env.SEED_DEMO_ACCOUNTS === "true");
}
async function seedCatalogData() {
  const canonicalServiceSlugs = SEED_SERVICES.map((s) => s.slug);
  await ServiceModel.deleteMany({ slug: { $nin: canonicalServiceSlugs } });
  for (const s of SEED_SERVICES) {
    await ServiceModel.findOneAndUpdate(
      { slug: s.slug },
      { $set: s },
      { upsert: true, returnDocument: "after" }
    );
  }
  for (const p of SEED_PRODUCTS) {
    await ProductModel.findOneAndUpdate(
      { slug: p.slug },
      { $set: p },
      { upsert: true, returnDocument: "after" }
    );
  }
  for (const ind of SEED_INDUSTRIES) {
    await IndustryModel.findOneAndUpdate(
      { slug: ind.slug },
      { $set: ind },
      { upsert: true, returnDocument: "after" }
    );
  }
  const canonicalProjectSlugs = SEED_PROJECTS.map((p) => p.slug);
  await ProjectModel.deleteMany({ slug: { $nin: canonicalProjectSlugs } });
  for (const pr of SEED_PROJECTS) {
    await ProjectModel.findOneAndUpdate(
      { slug: pr.slug },
      { $set: pr },
      { upsert: true, returnDocument: "after" }
    );
  }
  for (const b of SEED_BLOGS) {
    const publishedAt = new Date(Date.now() - (b.daysAgo || 0) * 24 * 60 * 60 * 1e3);
    await BlogPostModel.findOneAndUpdate(
      { slug: b.slug },
      {
        $set: {
          slug: b.slug,
          title: b.title,
          excerpt: b.excerpt,
          content: b.content,
          coverImage: b.coverImage,
          author: b.author,
          readTime: b.readTime,
          tags: b.tags,
          category: b.category,
          isPublished: b.isPublished,
          publishedAt
        }
      },
      { upsert: true, returnDocument: "after" }
    );
  }
  const canonicalCareerSlugs = SEED_CAREERS.map((c) => c.slug);
  await CareerOpeningModel.deleteMany({ slug: { $nin: canonicalCareerSlugs } });
  for (const c of SEED_CAREERS) {
    await CareerOpeningModel.findOneAndUpdate(
      { slug: c.slug },
      { $set: c },
      { upsert: true, returnDocument: "after" }
    );
  }
  for (const st of SEED_SETTINGS) {
    await SiteSettingModel.findOneAndUpdate(
      { key: st.key },
      { $set: st },
      { upsert: true, returnDocument: "after" }
    );
  }
}
async function bootstrapAdminFromEnv() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD?.trim();
  if (!adminEmail || !adminPassword || adminPassword.length < 12) {
    return;
  }
  const passwordHash = await import_bcryptjs.default.hash(adminPassword, 12);
  await UserModel.findOneAndUpdate(
    { email: adminEmail },
    {
      $setOnInsert: {
        email: adminEmail,
        passwordHash,
        name: "Adimire Administrator",
        role: "ADMIN",
        emailVerified: true,
        emailVerifiedAt: /* @__PURE__ */ new Date(),
        isActive: true,
        jobTitle: "Administrator",
        company: "Adimire Ent"
      }
    },
    { upsert: true, returnDocument: "after" }
  );
}
async function seedDemoAccountsForTesting() {
  if (!shouldSeedDemoAccounts()) {
    return;
  }
  const adminPassword = process.env.E2E_ADMIN_PASSWORD?.trim();
  const editorPassword = process.env.E2E_EDITOR_PASSWORD?.trim();
  const clientPassword = process.env.E2E_CLIENT_PASSWORD?.trim();
  if (!adminPassword || !editorPassword || !clientPassword) {
    return;
  }
  const [adminHash, editorHash, clientHash] = await Promise.all([
    import_bcryptjs.default.hash(adminPassword, 12),
    import_bcryptjs.default.hash(editorPassword, 12),
    import_bcryptjs.default.hash(clientPassword, 12)
  ]);
  const adminUser = await UserModel.findOneAndUpdate(
    { email: "admin@adimire.com" },
    {
      $setOnInsert: { passwordHash: adminHash },
      $set: {
        name: "Adimire Master Admin",
        role: "ADMIN",
        emailVerified: true,
        emailVerifiedAt: /* @__PURE__ */ new Date(),
        isActive: true,
        jobTitle: "Principal System Administrator",
        company: "Adimire Ent"
      }
    },
    { upsert: true, returnDocument: "after" }
  );
  await UserModel.findOneAndUpdate(
    { email: "editor@adimire.com" },
    {
      $setOnInsert: { passwordHash: editorHash },
      $set: {
        name: "Adimire Content Editor",
        role: "EDITOR",
        emailVerified: true,
        emailVerifiedAt: /* @__PURE__ */ new Date(),
        isActive: true,
        jobTitle: "Editorial & Portfolio Manager",
        company: "Adimire Ent"
      }
    },
    { upsert: true, returnDocument: "after" }
  );
  const demoClient = await UserModel.findOneAndUpdate(
    { email: "client@adimire.com" },
    {
      $setOnInsert: { passwordHash: clientHash },
      $set: {
        name: "Demo Client Account",
        role: "CLIENT",
        emailVerified: true,
        emailVerifiedAt: /* @__PURE__ */ new Date(),
        isActive: true,
        company: "Evaluation Workspace",
        jobTitle: "Product Stakeholder",
        phone: "+91 9766188988"
      }
    },
    { upsert: true, returnDocument: "after" }
  );
  const existingClientLead = await LeadModel.findOne({ userId: demoClient._id });
  if (!existingClientLead) {
    await LeadModel.create({
      userId: demoClient._id,
      fullName: "Demo Client Account",
      email: "client@adimire.com",
      phone: "+91 9766188988",
      company: "Evaluation Workspace",
      service: "Web Development",
      budget: "Under $15,000",
      message: "Sample evaluation inquiry connected to the demo CLIENT dashboard so you can inspect how submitted inquiries appear for authenticated users.",
      source: "seed_demo",
      status: "IN_DISCUSSION",
      assignedTo: adminUser.name,
      notes: "Sample evaluation record.",
      activities: [
        {
          action: "Inquiry Logged",
          notes: "Initial evaluation inquiry seeded for Client Dashboard demonstration.",
          performedBy: "System Seed",
          createdAt: /* @__PURE__ */ new Date()
        }
      ]
    });
  }
  const existingUpdate = await ProjectUpdateModel.findOne({ userId: demoClient._id });
  if (!existingUpdate) {
    await ProjectUpdateModel.insertMany([
      {
        userId: demoClient._id,
        projectName: "Adimire Sample Client Workspace",
        status: "IN_PROGRESS",
        milestone: "Phase 1 \u2014 Architecture & RBAC Verification",
        summary: "Demonstration project update entry showing how administrators publish milestone progress directly to a client account.",
        progress: 65,
        updatedBy: adminUser.name
      },
      {
        userId: demoClient._id,
        projectName: "Adimire Sample Client Workspace",
        status: "DELIVERED",
        milestone: "Discovery & Requirements Sign-off",
        summary: "Initial technical discovery checklist completed for demonstration workspace.",
        progress: 100,
        updatedBy: adminUser.name
      }
    ]);
  }
  const existingTicket = await SupportTicketModel.findOne({ userId: demoClient._id });
  if (!existingTicket) {
    await SupportTicketModel.create({
      userId: demoClient._id,
      subject: "Sample Support Inquiry \u2014 Architecture Walkthrough & Access",
      category: "TECHNICAL",
      priority: "MEDIUM",
      status: "IN_PROGRESS",
      description: "This sample support request demonstrates real-time communication between client accounts and the Adimire Ent engineering desk.",
      replies: [
        {
          authorId: String(adminUser._id),
          authorName: adminUser.name,
          authorRole: "ADMIN",
          message: "Welcome to the Client Portal support desk. Submit follow-up questions here anytime to reach our Narhe, Pune engineering team.",
          createdAt: /* @__PURE__ */ new Date()
        }
      ]
    });
  }
}
async function seedDatabase() {
  await seedCatalogData();
  await bootstrapAdminFromEnv();
  if (shouldSeedDemoAccounts()) {
    await seedDemoAccountsForTesting();
  }
}
async function seedDatabaseIfEmpty() {
  const serviceCount = await ServiceModel.countDocuments();
  if (serviceCount === 0) {
    await seedCatalogData();
  }
  await bootstrapAdminFromEnv();
  if (shouldSeedDemoAccounts()) {
    await seedDemoAccountsForTesting();
  }
}
var isCliEntry = typeof process !== "undefined" && Array.isArray(process.argv) && process.argv[1] && /seed\.(ts|js|mjs|cjs)$/.test(process.argv[1]);
if (isCliEntry) {
  (async () => {
    const connected = await connectDB();
    if (!connected) {
      console.error("MONGODB_URI is not configured. Set MONGODB_URI to seed MongoDB.");
      process.exit(1);
    }
    await seedDatabase();
    console.log("MongoDB seed completed successfully.");
    process.exit(0);
  })().catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  });
}

// server/config/db.ts
var g = globalThis;
var cache = g.__adimireMongoCache || {
  conn: null,
  promise: null,
  seeded: false,
  lastError: null
};
if (!g.__adimireMongoCache) {
  g.__adimireMongoCache = cache;
}
function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}
function isDbConnected() {
  return import_mongoose2.default.connection.readyState === 1;
}
function getLastDbError() {
  return cache.lastError;
}
async function connectDB() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    cache.lastError = null;
    return false;
  }
  if (import_mongoose2.default.connection.readyState === 1 && cache.conn) {
    if (!cache.seeded) {
      await seedDatabaseIfEmpty();
      cache.seeded = true;
    }
    return true;
  }
  if (!cache.promise) {
    cache.promise = import_mongoose2.default.connect(uri, {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5e3
    }).then(async (m) => {
      cache.conn = m;
      cache.lastError = null;
      if (!cache.seeded) {
        await seedDatabaseIfEmpty();
        cache.seeded = true;
      }
      return m;
    }).catch((err) => {
      cache.promise = null;
      cache.conn = null;
      cache.lastError = err instanceof Error ? err.message : "MongoDB connection error";
      return null;
    });
  }
  const result = await cache.promise;
  return Boolean(result && import_mongoose2.default.connection.readyState === 1);
}

// server/routes/health.ts
var import_express = require("express");

// server/middleware/auth.ts
var import_jose = require("jose");
var AUTH_COOKIE_NAME = "adimire_session_token";
var LEGACY_AUTH_COOKIE_NAME = "adimire_admin_token";
function isJwtConfigured() {
  return Boolean(process.env.JWT_SECRET && process.env.JWT_SECRET.trim().length >= 32);
}
function getJwtSecret() {
  const secret = process.env.JWT_SECRET?.trim();
  if (secret && secret.length >= 32) {
    return new TextEncoder().encode(secret);
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET (min 32 characters) must be configured in production.");
  }
  return new TextEncoder().encode("adimire-local-dev-only-jwt-secret-key-2026-min32");
}
function normalizeRole(raw) {
  if (raw === "ADMIN" || raw === "EDITOR" || raw === "CLIENT") {
    return raw;
  }
  return "CLIENT";
}
async function signToken(payload) {
  return new import_jose.SignJWT({
    id: payload.id,
    email: payload.email,
    name: payload.name,
    role: normalizeRole(payload.role)
  }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("7d").sign(getJwtSecret());
}
async function verifyToken(token) {
  try {
    const { payload } = await (0, import_jose.jwtVerify)(token, getJwtSecret());
    if (!payload.id || !payload.email) return null;
    return {
      id: String(payload.id),
      email: String(payload.email),
      name: String(payload.name || ""),
      role: normalizeRole(payload.role)
    };
  } catch {
    return null;
  }
}
function getAuthCookieOptions() {
  const isProd = process.env.NODE_ENV === "production";
  const crossSite = isProd && Boolean(process.env.CORS_ORIGIN);
  return {
    httpOnly: true,
    secure: isProd || crossSite,
    sameSite: crossSite ? "none" : "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7 * 1e3
  };
}
async function getAuthenticatedUser(req) {
  const token = req.cookies?.[AUTH_COOKIE_NAME] || req.cookies?.[LEGACY_AUTH_COOKIE_NAME] || (req.headers.authorization?.startsWith("Bearer ") ? req.headers.authorization.slice(7).trim() : "");
  if (!token || !isDbConnected()) return null;
  const session = await verifyToken(token);
  if (!session) return null;
  try {
    const dbUser = await UserModel.findById(session.id).select("email name role phone company jobTitle bio emailVerified isActive createdAt").lean();
    if (!dbUser || !dbUser.isActive) {
      return null;
    }
    return {
      id: String(dbUser._id),
      email: dbUser.email,
      name: dbUser.name,
      role: normalizeRole(dbUser.role),
      phone: dbUser.phone || null,
      company: dbUser.company || null,
      jobTitle: dbUser.jobTitle || null,
      bio: dbUser.bio || null,
      emailVerified: Boolean(dbUser.emailVerified),
      isActive: Boolean(dbUser.isActive),
      createdAt: new Date(dbUser.createdAt)
    };
  } catch {
    return null;
  }
}
function requireAuth(req, res, next) {
  getAuthenticatedUser(req).then((user) => {
    if (!user) {
      return res.status(401).json({ error: "Authentication required. Please sign in." });
    }
    req.authUser = user;
    return next();
  }).catch(() => res.status(401).json({ error: "Authentication required. Please sign in." }));
}
function requireRole(allowedRoles) {
  return (req, res, next) => {
    getAuthenticatedUser(req).then((user) => {
      if (!user) {
        return res.status(401).json({ error: "Authentication required. Please sign in." });
      }
      if (!allowedRoles.includes(user.role)) {
        return res.status(403).json({ error: "Forbidden: insufficient permissions for this action." });
      }
      req.authUser = user;
      return next();
    }).catch(() => res.status(401).json({ error: "Authentication required. Please sign in." }));
  };
}
var rateStore = /* @__PURE__ */ new Map();
function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = req.headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.length > 0) {
    return realIp.trim();
  }
  return req.ip || "127.0.0.1";
}
function checkRateLimit(req, scope, maxRequests = 10, windowMs = 6e4) {
  const ip = getClientIp(req);
  const key = `${scope}:${ip}`;
  const now = Date.now();
  const cutoff = now - windowMs;
  const existing = rateStore.get(key) || { timestamps: [] };
  existing.timestamps = existing.timestamps.filter((ts) => ts > cutoff);
  if (existing.timestamps.length >= maxRequests) {
    const oldest = existing.timestamps[0];
    const retryAfterMs = Math.max(1e3, oldest + windowMs - now);
    rateStore.set(key, existing);
    return { allowed: false, retryAfterSec: Math.ceil(retryAfterMs / 1e3) };
  }
  existing.timestamps.push(now);
  rateStore.set(key, existing);
  if (rateStore.size > 2e3) {
    rateStore.forEach((bucket, bucketKey) => {
      const fresh = bucket.timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) rateStore.delete(bucketKey);
    });
  }
  return { allowed: true, retryAfterSec: 0 };
}

// server/routes/health.ts
var router = (0, import_express.Router)();
router.get("/health", async (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const configured = isMongoConfigured();
  const connected = configured ? await connectDB() : false;
  let users = 0;
  if (connected && isDbConnected()) {
    try {
      users = await UserModel.countDocuments();
    } catch {
      users = 0;
    }
  }
  return res.status(200).json({
    ok: true,
    service: "adimire-ent-mern",
    stack: "MERN (MongoDB + Express + React/Vite + Node.js)",
    environment: process.env.NODE_ENV || "development",
    database: {
      active: connected ? "mongodb-mongoose" : "unconfigured-fallback",
      connected,
      users
    },
    mongodb: {
      configured,
      connected,
      ...getLastDbError() ? { error: getLastDbError() } : {}
    },
    security: {
      jwtConfigured: isJwtConfigured(),
      corsRestricted: process.env.NODE_ENV === "production"
    },
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  });
});
var health_default = router;

// server/routes/auth.ts
var import_express2 = require("express");
var import_bcryptjs2 = __toESM(require("bcryptjs"));

// server/lib/validation.ts
var import_zod = require("zod");
var strongPassword = import_zod.z.string().min(8, "Password must be at least 8 characters long.").max(128, "Password is too long.").regex(/[A-Z]/, "Password must include at least one uppercase letter.").regex(/[a-z]/, "Password must include at least one lowercase letter.").regex(/[0-9]/, "Password must include at least one number.");
var registerSchema = import_zod.z.object({
  name: import_zod.z.string().trim().min(2, "Full name must be at least 2 characters.").max(100),
  email: import_zod.z.string().trim().email("Please enter a valid work or personal email.").toLowerCase(),
  company: import_zod.z.string().trim().max(120).optional().or(import_zod.z.literal("")),
  phone: import_zod.z.string().trim().max(30).optional().or(import_zod.z.literal("")),
  password: strongPassword,
  confirmPassword: import_zod.z.string(),
  website_hp: import_zod.z.string().max(0).optional()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"]
});
var loginSchema = import_zod.z.object({
  email: import_zod.z.string().trim().email("Enter a valid email address.").toLowerCase(),
  password: import_zod.z.string().min(1, "Password is required.").max(128)
});
var forgotPasswordSchema = import_zod.z.object({
  email: import_zod.z.string().trim().email("Please enter a valid registered email.").toLowerCase()
});
var resetPasswordSchema = import_zod.z.object({
  token: import_zod.z.string().trim().min(16, "Invalid reset token."),
  password: strongPassword,
  confirmPassword: import_zod.z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"]
});
var profileUpdateSchema = import_zod.z.object({
  name: import_zod.z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  phone: import_zod.z.string().trim().max(30).optional().nullable(),
  company: import_zod.z.string().trim().max(120).optional().nullable(),
  jobTitle: import_zod.z.string().trim().max(120).optional().nullable(),
  bio: import_zod.z.string().trim().max(600).optional().nullable()
});
var inquirySchema = import_zod.z.object({
  fullName: import_zod.z.string().trim().min(2, "Full name is required.").max(100),
  email: import_zod.z.string().trim().email("Valid email address is required.").toLowerCase(),
  company: import_zod.z.string().trim().max(120).optional().or(import_zod.z.literal("")),
  phone: import_zod.z.string().trim().max(30).optional().or(import_zod.z.literal("")),
  service: import_zod.z.string().trim().min(2, "Please select a service.").max(120),
  budget: import_zod.z.string().trim().max(60).optional().or(import_zod.z.literal("")),
  message: import_zod.z.string().trim().min(15, "Please provide at least 15 characters describing your project.").max(4e3),
  source: import_zod.z.string().trim().max(50).optional(),
  website_hp: import_zod.z.string().max(0, "Spam submission rejected.").optional()
});
var applicationJsonSchema = import_zod.z.object({
  careerId: import_zod.z.string().trim().min(1, "Please select an open role."),
  fullName: import_zod.z.string().trim().min(2, "Full name is required.").max(100),
  email: import_zod.z.string().trim().email("Valid email is required.").toLowerCase(),
  phone: import_zod.z.string().trim().min(7, "Valid phone number is required.").max(30),
  portfolioUrl: import_zod.z.string().trim().url("Portfolio/GitHub must be a valid URL starting with http:// or https://").optional().or(import_zod.z.literal("")),
  resumeText: import_zod.z.string().trim().max(5e3).optional().or(import_zod.z.literal("")),
  coverLetter: import_zod.z.string().trim().max(3e3).optional().or(import_zod.z.literal("")),
  website_hp: import_zod.z.string().max(0, "Spam submission rejected.").optional()
});
var portfolioSchema = import_zod.z.object({
  slug: import_zod.z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers, and hyphens."),
  title: import_zod.z.string().trim().min(3).max(160),
  clientName: import_zod.z.string().trim().min(2).max(140),
  projectType: import_zod.z.enum([
    "INTERNAL_PROTOTYPE",
    "CONCEPT_PLATFORM",
    "REFERENCE_ARCHITECTURE",
    "CLIENT_WORK"
  ]),
  status: import_zod.z.enum(["PROTOTYPE", "IN_DEVELOPMENT", "LIVE_DEMO", "COMPLETED"]),
  category: import_zod.z.string().trim().min(2).max(100),
  industry: import_zod.z.string().trim().min(2).max(100),
  description: import_zod.z.string().trim().min(10).max(2e3),
  challenge: import_zod.z.string().trim().min(10).max(2e3),
  solution: import_zod.z.string().trim().min(10).max(2e3),
  results: import_zod.z.array(import_zod.z.string().trim().min(1)).optional().default([]),
  techStack: import_zod.z.array(import_zod.z.string().trim().min(1)).optional().default([]),
  screenshots: import_zod.z.array(import_zod.z.string().trim().min(1)).optional().default([]),
  liveUrl: import_zod.z.string().trim().max(300).optional().nullable(),
  isFeatured: import_zod.z.boolean().optional().default(false),
  order: import_zod.z.number().int().min(0).max(999).optional().default(0)
});
var blogPostSchema = import_zod.z.object({
  slug: import_zod.z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers, and hyphens."),
  title: import_zod.z.string().trim().min(5).max(180),
  excerpt: import_zod.z.string().trim().min(15).max(600),
  content: import_zod.z.string().trim().min(40).max(2e4),
  coverImage: import_zod.z.string().trim().max(300).optional().nullable(),
  author: import_zod.z.string().trim().min(2).max(100).optional().default("Adimire Engineering Team"),
  readTime: import_zod.z.string().trim().min(2).max(30).optional().default("5 min read"),
  category: import_zod.z.string().trim().min(2).max(80),
  tags: import_zod.z.array(import_zod.z.string().trim().min(1)).optional().default([]),
  isPublished: import_zod.z.boolean().optional().default(true)
});
var careerSchema = import_zod.z.object({
  slug: import_zod.z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers, and hyphens."),
  title: import_zod.z.string().trim().min(3).max(150),
  department: import_zod.z.string().trim().min(2).max(100),
  location: import_zod.z.string().trim().min(2).max(120),
  type: import_zod.z.enum(["FULL_TIME", "INTERNSHIP", "CONTRACT"]),
  experience: import_zod.z.string().trim().min(2).max(100),
  description: import_zod.z.string().trim().min(15).max(3e3),
  requirements: import_zod.z.array(import_zod.z.string().trim().min(1)).min(1),
  responsibilities: import_zod.z.array(import_zod.z.string().trim().min(1)).min(1),
  perks: import_zod.z.array(import_zod.z.string().trim().min(1)).optional().default([]),
  isActive: import_zod.z.boolean().optional().default(true)
});
var userRoleUpdateSchema = import_zod.z.object({
  role: import_zod.z.enum(["ADMIN", "EDITOR", "CLIENT"]).optional(),
  isActive: import_zod.z.boolean().optional()
});
var projectUpdateSchema = import_zod.z.object({
  userId: import_zod.z.string().trim().min(1),
  projectName: import_zod.z.string().trim().min(2).max(150),
  status: import_zod.z.enum(["DISCOVERY", "IN_PROGRESS", "REVIEW", "DELIVERED", "ON_HOLD"]),
  milestone: import_zod.z.string().trim().min(2).max(160),
  summary: import_zod.z.string().trim().min(5).max(1500),
  progress: import_zod.z.coerce.number().int().min(0).max(100).optional().default(0)
});
var projectUpdatePatchSchema = import_zod.z.object({
  projectName: import_zod.z.string().trim().min(2).max(150).optional(),
  status: import_zod.z.enum(["DISCOVERY", "IN_PROGRESS", "REVIEW", "DELIVERED", "ON_HOLD"]).optional(),
  milestone: import_zod.z.string().trim().min(2).max(160).optional(),
  summary: import_zod.z.string().trim().min(5).max(1500).optional(),
  progress: import_zod.z.coerce.number().int().min(0).max(100).optional()
});
var demoRequestSchema = import_zod.z.object({
  fullName: import_zod.z.string().trim().min(2, "Full name is required.").max(100),
  email: import_zod.z.string().trim().email("Valid work email is required.").toLowerCase(),
  phone: import_zod.z.string().trim().min(7, "Valid phone number is required.").max(30),
  company: import_zod.z.string().trim().max(120).optional().or(import_zod.z.literal("")),
  product: import_zod.z.string().trim().min(2, "Please select a solution prototype.").max(140),
  teamSize: import_zod.z.string().trim().max(60).optional().or(import_zod.z.literal("")),
  preferredDate: import_zod.z.string().trim().max(40).optional().or(import_zod.z.literal("")),
  message: import_zod.z.string().trim().max(2e3).optional().or(import_zod.z.literal("")),
  website_hp: import_zod.z.string().max(0, "Spam detected.").optional()
});
var demoPatchSchema = import_zod.z.object({
  status: import_zod.z.enum(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"]).optional(),
  notes: import_zod.z.string().trim().max(1500).optional()
});
var changePasswordSchema = import_zod.z.object({
  currentPassword: import_zod.z.string().min(1, "Current password is required.").max(128),
  newPassword: strongPassword,
  confirmPassword: import_zod.z.string()
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "New passwords do not match.",
  path: ["confirmPassword"]
});
var supportTicketSchema = import_zod.z.object({
  subject: import_zod.z.string().trim().min(4, "Subject must be at least 4 characters.").max(160),
  category: import_zod.z.enum(["TECHNICAL", "BILLING", "PROJECT_SCOPE", "ACCOUNT", "GENERAL"]).default("TECHNICAL"),
  priority: import_zod.z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).default("MEDIUM"),
  description: import_zod.z.string().trim().min(15, "Please provide at least 15 characters describing your request.").max(4e3)
});
var supportReplySchema = import_zod.z.object({
  message: import_zod.z.string().trim().min(2, "Reply cannot be empty.").max(3e3)
});
var supportPatchSchema = import_zod.z.object({
  status: import_zod.z.enum(["OPEN", "IN_PROGRESS", "WAITING_CLIENT", "RESOLVED", "CLOSED"]).optional(),
  priority: import_zod.z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).optional(),
  adminNotes: import_zod.z.string().trim().max(2e3).optional().nullable()
});
var clientDocumentMetaSchema = import_zod.z.object({
  userId: import_zod.z.string().trim().optional(),
  projectName: import_zod.z.string().trim().min(2, "Project name is required.").max(140),
  title: import_zod.z.string().trim().min(2, "Document title is required.").max(160),
  category: import_zod.z.enum(["PROPOSAL", "CONTRACT", "ARCHITECTURE", "INVOICE", "DELIVERABLE", "OTHER"]).default("DELIVERABLE"),
  notes: import_zod.z.string().trim().max(1e3).optional().or(import_zod.z.literal(""))
});
var testimonialSchema = import_zod.z.object({
  authorName: import_zod.z.string().trim().min(2, "Author name is required.").max(100),
  authorRole: import_zod.z.string().trim().min(2, "Author role is required.").max(100),
  company: import_zod.z.string().trim().min(1, "Company name is required.").max(120),
  quote: import_zod.z.string().trim().min(10, "Quote must be at least 10 characters.").max(1200),
  rating: import_zod.z.coerce.number().int().min(1).max(5).default(5),
  avatarUrl: import_zod.z.string().trim().max(300).optional().nullable(),
  isPublished: import_zod.z.boolean().optional().default(true),
  order: import_zod.z.coerce.number().int().min(0).max(999).optional().default(0)
});
var mediaMetaSchema = import_zod.z.object({
  title: import_zod.z.string().trim().min(1, "Image title is required.").max(160),
  altText: import_zod.z.string().trim().max(240).optional().default(""),
  category: import_zod.z.enum(["GENERAL", "HERO", "PORTFOLIO", "BLOG", "TEAM", "BRAND"]).default("GENERAL")
});

// server/lib/tokens.ts
var import_crypto = __toESM(require("crypto"));
function generateSecureToken(bytes = 32) {
  return import_crypto.default.randomBytes(bytes).toString("hex");
}
function hashToken(rawToken) {
  return import_crypto.default.createHash("sha256").update(rawToken).digest("hex");
}

// server/routes/auth.ts
var router2 = (0, import_express2.Router)();
router2.get("/me", async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const user = await getAuthenticatedUser(req);
  if (!user) {
    return res.status(200).json({ authenticated: false, user: null });
  }
  return res.status(200).json({
    authenticated: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      company: user.company,
      phone: user.phone,
      jobTitle: user.jobTitle,
      emailVerified: user.emailVerified
    }
  });
});
router2.post("/login", async (req, res) => {
  const limit = checkRateLimit(req, "auth_login", 12, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many sign-in attempts. Please wait ${limit.retryAfterSec}s.`
    });
  }
  if (!isDbConnected()) {
    return res.status(503).json({
      error: "Database unavailable. Configure MONGODB_URI on the Express server."
    });
  }
  if (process.env.NODE_ENV === "production" && !isJwtConfigured()) {
    return res.status(503).json({
      error: "Authentication service is not fully configured (JWT_SECRET required in production)."
    });
  }
  try {
    const email = String(req.body?.email || "");
    const password = String(req.body?.password || "");
    const nextPath = String(req.body?.next || "");
    const isJson = (req.headers["content-type"] || "").includes("application/json");
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      if (!isJson) {
        return res.redirect(303, "/login?error=missing_credentials");
      }
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Valid email and password are required."
      });
    }
    const user = await UserModel.findOne({ email: parsed.data.email });
    if (!user || !user.isActive) {
      if (!isJson) {
        return res.redirect(303, "/login?error=invalid_credentials");
      }
      return res.status(401).json({ error: "Invalid email or password." });
    }
    const isMatch = await import_bcryptjs2.default.compare(parsed.data.password, user.passwordHash);
    if (!isMatch) {
      if (!isJson) {
        return res.redirect(303, "/login?error=invalid_credentials");
      }
      return res.status(401).json({ error: "Invalid email or password." });
    }
    const role = normalizeRole(user.role);
    const token = await signToken({
      id: String(user._id),
      email: user.email,
      name: user.name,
      role
    });
    try {
      await AuditLogModel.create({
        action: "USER_LOGIN",
        entity: "User",
        entityId: String(user._id),
        performedBy: user.email,
        details: JSON.stringify({ role })
      });
    } catch {
    }
    const defaultDest = role === "CLIENT" ? "/dashboard" : "/admin";
    const safeNext = nextPath.startsWith("/") && !nextPath.startsWith("//") ? role === "CLIENT" && nextPath.startsWith("/admin") ? "/dashboard" : nextPath : defaultDest;
    const cookieOpts = getAuthCookieOptions();
    res.cookie(AUTH_COOKIE_NAME, token, cookieOpts);
    res.clearCookie(LEGACY_AUTH_COOKIE_NAME, { path: "/" });
    if (!isJson) {
      return res.redirect(303, safeNext);
    }
    return res.status(200).json({
      success: true,
      redirectTo: safeNext,
      user: {
        id: String(user._id),
        email: user.email,
        name: user.name,
        role,
        emailVerified: Boolean(user.emailVerified)
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Authentication failed." });
  }
});
router2.post("/register", async (req, res) => {
  const limit = checkRateLimit(req, "auth_register", 8, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many registration attempts. Try again in ${limit.retryAfterSec}s.`
    });
  }
  if (!isDbConnected()) {
    return res.status(503).json({
      error: "Database unavailable. Configure MONGODB_URI on the Express server."
    });
  }
  if (process.env.NODE_ENV === "production" && !isJwtConfigured()) {
    return res.status(503).json({
      error: "Authentication service is not fully configured (JWT_SECRET required in production)."
    });
  }
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid registration details."
      });
    }
    const { name, email, company, phone, password } = parsed.data;
    const existing = await UserModel.findOne({ email }).select("_id").lean();
    if (existing) {
      return res.status(409).json({
        error: "An account with this email already exists. Please sign in instead."
      });
    }
    const passwordHash = await import_bcryptjs2.default.hash(password, 12);
    const createdUser = await UserModel.create({
      name,
      email,
      company: company || null,
      phone: phone || null,
      passwordHash,
      role: "CLIENT",
      emailVerified: false,
      isActive: true
    });
    const rawVerifyToken = generateSecureToken();
    const tokenHash = hashToken(rawVerifyToken);
    await VerificationTokenModel.create({
      userId: createdUser._id,
      tokenHash,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1e3)
    });
    await LeadModel.updateMany(
      { email: createdUser.email, userId: null },
      { $set: { userId: createdUser._id } }
    );
    try {
      await AuditLogModel.create({
        action: "USER_REGISTERED",
        entity: "User",
        entityId: String(createdUser._id),
        performedBy: createdUser.email,
        details: JSON.stringify({ role: "CLIENT" })
      });
    } catch {
    }
    const sessionToken = await signToken({
      id: String(createdUser._id),
      email: createdUser.email,
      name: createdUser.name,
      role: "CLIENT"
    });
    res.cookie(AUTH_COOKIE_NAME, sessionToken, getAuthCookieOptions());
    const smtpConfigured = Boolean(process.env.SMTP_HOST);
    return res.status(201).json({
      success: true,
      user: {
        id: String(createdUser._id),
        email: createdUser.email,
        name: createdUser.name,
        role: "CLIENT",
        emailVerified: false
      },
      redirectTo: "/dashboard",
      emailSent: smtpConfigured,
      verificationPending: true,
      message: smtpConfigured ? "Account created. Verification link sent to your email." : "Account created with CLIENT role. Verification token generated; automated email delivery requires SMTP configuration.",
      ...process.env.NODE_ENV !== "production" ? { verificationUrl: `/verify-email?token=${rawVerifyToken}` } : {}
    });
  } catch (err) {
    console.error("Register error:", err);
    return res.status(500).json({ error: "Unable to complete registration at this time." });
  }
});
router2.post("/logout", (_req, res) => {
  const opts = { ...getAuthCookieOptions(), maxAge: 0 };
  res.cookie(AUTH_COOKIE_NAME, "", opts);
  res.cookie(LEGACY_AUTH_COOKIE_NAME, "", opts);
  return res.status(200).json({ success: true });
});
router2.post("/forgot-password", async (req, res) => {
  const limit = checkRateLimit(req, "auth_forgot", 5, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many requests. Please wait ${limit.retryAfterSec}s.`
    });
  }
  if (!isDbConnected()) {
    return res.status(503).json({
      error: "Database unavailable. Configure MONGODB_URI on the Express server."
    });
  }
  if (process.env.NODE_ENV === "production" && !isJwtConfigured()) {
    return res.status(503).json({
      error: "Authentication service is not fully configured (JWT_SECRET required in production)."
    });
  }
  try {
    const parsed = forgotPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Enter a valid email address."
      });
    }
    const smtpConfigured = Boolean(process.env.SMTP_HOST);
    const user = await UserModel.findOne({ email: parsed.data.email }).select("_id email isActive").lean();
    if (user && user.isActive) {
      const rawToken = generateSecureToken();
      const tokenHash = hashToken(rawToken);
      await PasswordResetTokenModel.create({
        userId: user._id,
        tokenHash,
        expiresAt: new Date(Date.now() + 60 * 60 * 1e3)
      });
    }
    return res.status(200).json({
      success: true,
      emailSent: smtpConfigured,
      message: smtpConfigured ? "If an active account exists for this email, a password reset link has been queued for delivery." : "Password reset token recorded if the account exists. Automated email delivery is not configured on this server (contact hrd@adimire.com or configure SMTP)."
    });
  } catch (err) {
    console.error("Forgot password error:", err);
    return res.status(500).json({ error: "Unable to process request." });
  }
});
router2.post("/reset-password", async (req, res) => {
  const limit = checkRateLimit(req, "auth_reset", 8, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many requests. Please wait ${limit.retryAfterSec}s.`
    });
  }
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database unavailable." });
  }
  try {
    const parsed = resetPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid password reset input."
      });
    }
    const tokenHash = hashToken(parsed.data.token);
    const tokenRecord = await PasswordResetTokenModel.findOne({ tokenHash });
    if (!tokenRecord || tokenRecord.usedAt || tokenRecord.expiresAt < /* @__PURE__ */ new Date()) {
      return res.status(400).json({ error: "Reset link is invalid or has expired." });
    }
    const newHash = await import_bcryptjs2.default.hash(parsed.data.password, 12);
    await Promise.all([
      UserModel.findByIdAndUpdate(tokenRecord.userId, { $set: { passwordHash: newHash } }),
      PasswordResetTokenModel.findByIdAndUpdate(tokenRecord._id, {
        $set: { usedAt: /* @__PURE__ */ new Date() }
      }),
      AuditLogModel.create({
        action: "PASSWORD_RESET_COMPLETED",
        entity: "User",
        entityId: String(tokenRecord.userId),
        performedBy: String(tokenRecord.userId)
      })
    ]);
    return res.status(200).json({
      success: true,
      message: "Your password has been updated. You can now sign in."
    });
  } catch (err) {
    console.error("Reset password error:", err);
    return res.status(500).json({ error: "Password reset failed." });
  }
});
router2.post("/verify-email", async (req, res) => {
  const limit = checkRateLimit(req, "auth_verify", 10, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many verification requests. Please wait ${limit.retryAfterSec}s.`
    });
  }
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database unavailable." });
  }
  try {
    const rawToken = typeof req.body?.token === "string" ? req.body.token.trim() : "";
    if (rawToken.length < 16) {
      return res.status(400).json({ error: "Invalid verification token." });
    }
    const tokenHash = hashToken(rawToken);
    const record = await VerificationTokenModel.findOne({ tokenHash });
    if (!record || record.usedAt || record.expiresAt < /* @__PURE__ */ new Date()) {
      return res.status(400).json({ error: "Verification link is invalid or has expired." });
    }
    await Promise.all([
      UserModel.findByIdAndUpdate(record.userId, {
        $set: { emailVerified: true, emailVerifiedAt: /* @__PURE__ */ new Date() }
      }),
      VerificationTokenModel.findByIdAndUpdate(record._id, {
        $set: { usedAt: /* @__PURE__ */ new Date() }
      })
    ]);
    return res.status(200).json({
      success: true,
      message: "Email address verified successfully."
    });
  } catch (err) {
    console.error("Verify email error:", err);
    return res.status(500).json({ error: "Verification failed." });
  }
});
router2.get("/callback", (_req, res) => {
  return res.redirect("/login?error=auth_callback_failed");
});
var auth_default = router2;

// server/routes/catalog.ts
var import_express3 = require("express");
var router3 = (0, import_express3.Router)();
function toArrayOrPreserve(val) {
  if (Array.isArray(val)) return val;
  if (typeof val === "string") {
    try {
      return JSON.parse(val);
    } catch {
      return [];
    }
  }
  return [];
}
function getFallbackBlogs() {
  return SEED_BLOGS.map((b, i) => ({
    id: `seed-blog-${i + 1}`,
    ...b,
    publishedAt: new Date(Date.now() - (b.daysAgo || 0) * 864e5).toISOString()
  }));
}
router3.get("/public/home", async (_req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        projects: SEED_PROJECTS.slice(0, 3).map((p, idx) => ({ id: `seed-proj-${idx}`, ...p })),
        articles: getFallbackBlogs().slice(0, 2),
        products: SEED_PRODUCTS.slice(0, 4).map((p, idx) => ({ id: `seed-prod-${idx}`, ...p })),
        testimonials: []
      });
    }
    const [projects, articles, products, testimonials] = await Promise.all([
      ProjectModel.find().select("slug title projectType status industry category description techStack screenshots order").sort({ order: 1 }).limit(3),
      BlogPostModel.find({ isPublished: true }).select("slug title excerpt category readTime publishedAt").sort({ publishedAt: -1 }).limit(2),
      ProductModel.find().select("slug name tagline category status priority").sort({ priority: 1 }).limit(4),
      TestimonialModel.find({ isPublished: true }).select("authorName authorRole company quote rating avatarUrl order").sort({ order: 1, createdAt: -1 }).limit(6)
    ]);
    return res.status(200).json({ projects, articles, products, testimonials });
  } catch {
    return res.status(500).json({ error: "Failed to load homepage data." });
  }
});
router3.get("/services", async (_req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        services: SEED_SERVICES.map((s, idx) => ({ id: `seed-srv-${idx}`, ...s }))
      });
    }
    const services = await ServiceModel.find().sort({ order: 1 });
    return res.status(200).json({ services });
  } catch {
    return res.status(500).json({ error: "Failed to fetch services." });
  }
});
router3.get("/services/slug/:slug", async (req, res) => {
  try {
    const slug = req.params.slug;
    const service = isDbConnected() ? await ServiceModel.findOne({ slug }) : SEED_SERVICES.find((s) => s.slug === slug) || null;
    if (!service) {
      return res.status(404).json({ error: "Service not found." });
    }
    return res.status(200).json({ service });
  } catch {
    return res.status(500).json({ error: "Failed to fetch service details." });
  }
});
router3.post("/services", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const body = req.body || {};
    if (!body.slug || !body.title || !body.shortDesc || !body.fullDesc) {
      return res.status(400).json({ error: "Slug, title, and descriptions are required." });
    }
    const service = await ServiceModel.create({
      slug: String(body.slug).trim().toLowerCase(),
      title: String(body.title).trim(),
      tagline: body.tagline ? String(body.tagline).trim() : null,
      category: String(body.category || "Core Engineering").trim(),
      shortDesc: String(body.shortDesc).trim(),
      fullDesc: String(body.fullDesc).trim(),
      icon: String(body.icon || "Sparkles").trim(),
      layoutVariant: String(body.layoutVariant || "standard"),
      features: toArrayOrPreserve(body.features),
      deliverables: toArrayOrPreserve(body.deliverables),
      pricingGuide: body.pricingGuide || null,
      isFeatured: Boolean(body.isFeatured),
      order: Number(body.order) || 0
    });
    try {
      await AuditLogModel.create({
        action: "SERVICE_CREATED",
        entity: "Service",
        entityId: String(service._id),
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(201).json({ success: true, service });
  } catch (err) {
    console.error("Create service error:", err);
    return res.status(500).json({ error: "Failed to create service." });
  }
});
router3.put("/services/:id", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const body = req.body || {};
    const updated = await ServiceModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...body.title !== void 0 && { title: body.title },
          ...body.slug !== void 0 && { slug: body.slug },
          ...body.tagline !== void 0 && { tagline: body.tagline },
          ...body.category !== void 0 && { category: body.category },
          ...body.shortDesc !== void 0 && { shortDesc: body.shortDesc },
          ...body.fullDesc !== void 0 && { fullDesc: body.fullDesc },
          ...body.icon !== void 0 && { icon: body.icon },
          ...body.features !== void 0 && { features: toArrayOrPreserve(body.features) },
          ...body.deliverables !== void 0 && { deliverables: toArrayOrPreserve(body.deliverables) },
          ...body.pricingGuide !== void 0 && { pricingGuide: body.pricingGuide },
          isFeatured: Boolean(body.isFeatured),
          order: Number(body.order) || 0
        }
      },
      { returnDocument: "after" }
    );
    if (!updated) return res.status(404).json({ error: "Service not found." });
    try {
      await AuditLogModel.create({
        action: "SERVICE_UPDATED",
        entity: "Service",
        entityId: String(updated._id),
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true, service: updated });
  } catch {
    return res.status(500).json({ error: "Failed to update service." });
  }
});
router3.delete("/services/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const deleted = await ServiceModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Service not found." });
    try {
      await AuditLogModel.create({
        action: "SERVICE_DELETED",
        entity: "Service",
        entityId: req.params.id,
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true, message: "Service deleted." });
  } catch {
    return res.status(500).json({ error: "Failed to delete service." });
  }
});
router3.get("/products", async (_req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        products: SEED_PRODUCTS.map((p, idx) => ({ id: `seed-prod-${idx}`, ...p }))
      });
    }
    const products = await ProductModel.find().sort({ priority: 1 });
    return res.status(200).json({ products });
  } catch {
    return res.status(500).json({ error: "Failed to fetch products." });
  }
});
router3.get("/products/slug/:slug", async (req, res) => {
  try {
    const slug = req.params.slug;
    if (!isDbConnected()) {
      const idx = SEED_PRODUCTS.findIndex((p) => p.slug === slug);
      if (idx === -1) return res.status(404).json({ error: "Product not found." });
      return res.status(200).json({
        product: { id: `seed-prod-${idx}`, ...SEED_PRODUCTS[idx] },
        otherProducts: SEED_PRODUCTS.filter((p) => p.slug !== slug).slice(0, 3).map((p, i) => ({ id: `seed-other-${i}`, ...p }))
      });
    }
    const product = await ProductModel.findOne({ slug });
    if (!product) return res.status(404).json({ error: "Product not found." });
    const otherProducts = await ProductModel.find({ slug: { $ne: slug } }).sort({ priority: 1 }).limit(3);
    return res.status(200).json({ product, otherProducts });
  } catch {
    return res.status(500).json({ error: "Failed to load product details." });
  }
});
router3.post("/products", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const body = req.body || {};
    const product = await ProductModel.create({
      slug: String(body.slug).trim().toLowerCase(),
      name: String(body.name).trim(),
      tagline: String(body.tagline).trim(),
      category: String(body.category || "Prototype").trim(),
      overview: String(body.overview).trim(),
      features: toArrayOrPreserve(body.features),
      techStack: toArrayOrPreserve(body.techStack),
      metrics: toArrayOrPreserve(body.metrics),
      status: String(body.status || "PROTOTYPE"),
      priority: Number(body.priority) || 1,
      isFeatured: Boolean(body.isFeatured),
      demoUrl: body.demoUrl || null
    });
    try {
      await AuditLogModel.create({
        action: "PRODUCT_CREATED",
        entity: "Product",
        entityId: String(product._id),
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(201).json({ success: true, product });
  } catch {
    return res.status(500).json({ error: "Failed to create product." });
  }
});
router3.put("/products/:id", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const body = req.body || {};
    const updated = await ProductModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...body.name !== void 0 && { name: body.name },
          ...body.slug !== void 0 && { slug: body.slug },
          ...body.tagline !== void 0 && { tagline: body.tagline },
          ...body.category !== void 0 && { category: body.category },
          ...body.overview !== void 0 && { overview: body.overview },
          ...body.status !== void 0 && { status: body.status },
          priority: Number(body.priority) || 1,
          isFeatured: Boolean(body.isFeatured),
          ...body.demoUrl !== void 0 && { demoUrl: body.demoUrl }
        }
      },
      { returnDocument: "after" }
    );
    if (!updated) return res.status(404).json({ error: "Product not found." });
    try {
      await AuditLogModel.create({
        action: "PRODUCT_UPDATED",
        entity: "Product",
        entityId: String(updated._id),
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true, product: updated });
  } catch {
    return res.status(500).json({ error: "Failed to update product." });
  }
});
router3.delete("/products/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    await ProductModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: "Product deleted." });
  } catch {
    return res.status(500).json({ error: "Failed to delete product." });
  }
});
router3.get("/industries", async (_req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        industries: SEED_INDUSTRIES.map((ind, idx) => ({ id: `seed-ind-${idx}`, ...ind }))
      });
    }
    const industries = await IndustryModel.find().sort({ order: 1 });
    return res.status(200).json({ industries });
  } catch {
    return res.status(500).json({ error: "Failed to load industries." });
  }
});
router3.get("/industries/slug/:slug", async (req, res) => {
  try {
    const slug = req.params.slug;
    if (!isDbConnected()) {
      const idx = SEED_INDUSTRIES.findIndex((i) => i.slug === slug);
      if (idx === -1) return res.status(404).json({ error: "Industry not found." });
      return res.status(200).json({
        industry: { id: `seed-ind-${idx}`, ...SEED_INDUSTRIES[idx] },
        otherIndustries: SEED_INDUSTRIES.filter((i) => i.slug !== slug).slice(0, 3).map((i, k) => ({ id: `seed-oind-${k}`, ...i }))
      });
    }
    const industry = await IndustryModel.findOne({ slug });
    if (!industry) return res.status(404).json({ error: "Industry not found." });
    const otherIndustries = await IndustryModel.find({ slug: { $ne: slug } }).sort({ order: 1 }).limit(3);
    return res.status(200).json({ industry, otherIndustries });
  } catch {
    return res.status(500).json({ error: "Failed to load industry details." });
  }
});
router3.get("/portfolio", async (req, res) => {
  try {
    const slugsParam = typeof req.query.slugs === "string" ? req.query.slugs : "";
    const slugList = slugsParam ? slugsParam.split(",").map((s) => s.trim()).filter(Boolean) : null;
    if (!isDbConnected()) {
      const filtered = slugList ? SEED_PROJECTS.filter((p) => slugList.includes(p.slug)) : SEED_PROJECTS;
      return res.status(200).json({
        projects: filtered.map((p, idx) => ({ id: `seed-proj-${idx}`, ...p }))
      });
    }
    const query = slugList ? { slug: { $in: slugList } } : {};
    const projects = await ProjectModel.find(query).sort({ order: 1 });
    return res.status(200).json({ projects });
  } catch {
    return res.status(500).json({ error: "Failed to load portfolio projects." });
  }
});
router3.get("/portfolio/slug/:slug", async (req, res) => {
  try {
    const slug = req.params.slug;
    if (!isDbConnected()) {
      const idx = SEED_PROJECTS.findIndex((p) => p.slug === slug);
      if (idx === -1) return res.status(404).json({ error: "Project not found." });
      return res.status(200).json({
        project: { id: `seed-proj-${idx}`, ...SEED_PROJECTS[idx] },
        otherProjects: SEED_PROJECTS.filter((p) => p.slug !== slug).slice(0, 3).map((p, k) => ({ id: `seed-oproj-${k}`, ...p }))
      });
    }
    const project = await ProjectModel.findOne({ slug });
    if (!project) return res.status(404).json({ error: "Project not found." });
    const otherProjects = await ProjectModel.find({ slug: { $ne: slug } }).sort({ order: 1 }).limit(3);
    return res.status(200).json({ project, otherProjects });
  } catch {
    return res.status(500).json({ error: "Failed to load project details." });
  }
});
router3.post("/portfolio", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const parsed = portfolioSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid portfolio project payload."
      });
    }
    const data = parsed.data;
    const project = await ProjectModel.create({
      slug: data.slug,
      title: data.title,
      clientName: data.clientName,
      projectType: data.projectType,
      status: data.status,
      category: data.category,
      industry: data.industry,
      description: data.description,
      challenge: data.challenge,
      solution: data.solution,
      results: data.results,
      techStack: data.techStack,
      screenshots: data.screenshots,
      liveUrl: data.liveUrl || null,
      isFeatured: data.isFeatured,
      order: data.order
    });
    try {
      await AuditLogModel.create({
        action: "PORTFOLIO_CREATED",
        entity: "Project",
        entityId: String(project._id),
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(201).json({ success: true, project });
  } catch (err) {
    console.error("Portfolio create error:", err);
    return res.status(500).json({ error: "Failed to create portfolio project." });
  }
});
router3.put("/portfolio/:id", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const parsed = portfolioSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid portfolio update data."
      });
    }
    const data = parsed.data;
    const project = await ProjectModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          slug: data.slug,
          title: data.title,
          clientName: data.clientName,
          projectType: data.projectType,
          status: data.status,
          category: data.category,
          industry: data.industry,
          description: data.description,
          challenge: data.challenge,
          solution: data.solution,
          results: data.results,
          techStack: data.techStack,
          screenshots: data.screenshots,
          liveUrl: data.liveUrl || null,
          isFeatured: data.isFeatured,
          order: data.order
        }
      },
      { returnDocument: "after" }
    );
    if (!project) return res.status(404).json({ error: "Project not found." });
    try {
      await AuditLogModel.create({
        action: "PORTFOLIO_UPDATED",
        entity: "Project",
        entityId: String(project._id),
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true, project });
  } catch {
    return res.status(500).json({ error: "Failed to update portfolio project." });
  }
});
router3.delete("/portfolio/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    await ProjectModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: "PORTFOLIO_DELETED",
        entity: "Project",
        entityId: req.params.id,
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: "Failed to delete portfolio project." });
  }
});
router3.get("/blogs", async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({ posts: getFallbackBlogs() });
    }
    const user = await getAuthenticatedUser(req);
    const canViewDrafts = user && (user.role === "ADMIN" || user.role === "EDITOR");
    const posts = await BlogPostModel.find(canViewDrafts ? {} : { isPublished: true }).sort({
      publishedAt: -1
    });
    return res.status(200).json({ posts });
  } catch {
    return res.status(500).json({ error: "Failed to load blog posts." });
  }
});
router3.get("/blogs/slug/:slug", async (req, res) => {
  try {
    const slug = req.params.slug;
    if (!isDbConnected()) {
      const all = getFallbackBlogs();
      const post2 = all.find((p) => p.slug === slug);
      if (!post2) return res.status(404).json({ error: "Article not found." });
      return res.status(200).json({
        post: post2,
        otherPosts: all.filter((p) => p.slug !== slug).slice(0, 3)
      });
    }
    const post = await BlogPostModel.findOne({ slug });
    if (!post || !post.isPublished) {
      return res.status(404).json({ error: "Article not found." });
    }
    const otherPosts = await BlogPostModel.find({
      isPublished: true,
      slug: { $ne: post.slug }
    }).sort({ publishedAt: -1 }).limit(3);
    return res.status(200).json({ post, otherPosts });
  } catch {
    return res.status(500).json({ error: "Failed to load article." });
  }
});
router3.post("/blogs", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const parsed = blogPostSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid article input."
      });
    }
    const d = parsed.data;
    const post = await BlogPostModel.create({
      slug: d.slug,
      title: d.title,
      excerpt: d.excerpt,
      content: d.content,
      coverImage: d.coverImage || "/images/cloud-technology.webp",
      author: d.author,
      readTime: d.readTime,
      category: d.category,
      tags: d.tags,
      isPublished: d.isPublished,
      publishedAt: /* @__PURE__ */ new Date()
    });
    try {
      await AuditLogModel.create({
        action: "ARTICLE_CREATED",
        entity: "BlogPost",
        entityId: String(post._id),
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(201).json({ success: true, post });
  } catch {
    return res.status(500).json({ error: "Failed to create article." });
  }
});
router3.put("/blogs/:id", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const parsed = blogPostSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid article input."
      });
    }
    const d = parsed.data;
    const post = await BlogPostModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          slug: d.slug,
          title: d.title,
          excerpt: d.excerpt,
          content: d.content,
          coverImage: d.coverImage || "/images/cloud-technology.webp",
          author: d.author,
          readTime: d.readTime,
          category: d.category,
          tags: d.tags,
          isPublished: d.isPublished
        }
      },
      { returnDocument: "after" }
    );
    if (!post) return res.status(404).json({ error: "Article not found." });
    try {
      await AuditLogModel.create({
        action: "ARTICLE_UPDATED",
        entity: "BlogPost",
        entityId: String(post._id),
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true, post });
  } catch {
    return res.status(500).json({ error: "Failed to update article." });
  }
});
router3.delete("/blogs/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    await BlogPostModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: "ARTICLE_DELETED",
        entity: "BlogPost",
        entityId: req.params.id,
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: "Failed to delete article." });
  }
});
router3.get("/careers", async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        careers: SEED_CAREERS.map((c, idx) => ({ id: `seed-career-${idx}`, ...c }))
      });
    }
    const user = await getAuthenticatedUser(req);
    const isAdmin = user && user.role === "ADMIN";
    const docs = await CareerOpeningModel.find(isAdmin ? {} : { isActive: true }).sort({
      createdAt: -1
    });
    if (!isAdmin) {
      return res.status(200).json({ careers: docs });
    }
    const appCounts = await JobApplicationModel.aggregate([
      { $group: { _id: "$careerId", count: { $sum: 1 } } }
    ]);
    const countMap = /* @__PURE__ */ new Map();
    for (const row of appCounts) {
      countMap.set(String(row._id), Number(row.count));
    }
    const careers = docs.map((c) => {
      const obj = c.toJSON();
      return {
        ...obj,
        _count: { applications: countMap.get(String(c._id)) || 0 }
      };
    });
    return res.status(200).json({ careers });
  } catch {
    return res.status(500).json({ error: "Failed to load career openings." });
  }
});
router3.get("/careers/slug/:slug", async (req, res) => {
  try {
    const slug = req.params.slug;
    if (!isDbConnected()) {
      const idx = SEED_CAREERS.findIndex((c) => c.slug === slug);
      if (idx === -1) return res.status(404).json({ error: "Role not found." });
      return res.status(200).json({
        career: { id: `seed-career-${idx}`, ...SEED_CAREERS[idx] }
      });
    }
    const career = await CareerOpeningModel.findOne({ slug });
    if (!career || !career.isActive) {
      return res.status(404).json({ error: "Role not found." });
    }
    return res.status(200).json({ career });
  } catch {
    return res.status(500).json({ error: "Failed to load role details." });
  }
});
router3.post("/careers", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const parsed = careerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid career payload."
      });
    }
    const d = parsed.data;
    const career = await CareerOpeningModel.create({
      slug: d.slug,
      title: d.title,
      department: d.department,
      location: d.location,
      type: d.type,
      experience: d.experience,
      description: d.description,
      requirements: d.requirements,
      responsibilities: d.responsibilities,
      perks: d.perks,
      isActive: d.isActive
    });
    try {
      await AuditLogModel.create({
        action: "CAREER_CREATED",
        entity: "CareerOpening",
        entityId: String(career._id),
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(201).json({ success: true, career });
  } catch {
    return res.status(500).json({ error: "Failed to create career opening." });
  }
});
router3.put("/careers/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const parsed = careerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid career payload."
      });
    }
    const d = parsed.data;
    const career = await CareerOpeningModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          slug: d.slug,
          title: d.title,
          department: d.department,
          location: d.location,
          type: d.type,
          experience: d.experience,
          description: d.description,
          requirements: d.requirements,
          responsibilities: d.responsibilities,
          perks: d.perks,
          isActive: d.isActive
        }
      },
      { returnDocument: "after" }
    );
    if (!career) return res.status(404).json({ error: "Career opening not found." });
    try {
      await AuditLogModel.create({
        action: "CAREER_UPDATED",
        entity: "CareerOpening",
        entityId: String(career._id),
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true, career });
  } catch {
    return res.status(500).json({ error: "Failed to update career opening." });
  }
});
router3.delete("/careers/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    await CareerOpeningModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: "CAREER_DELETED",
        entity: "CareerOpening",
        entityId: req.params.id,
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: "Failed to delete career opening." });
  }
});
var catalog_default = router3;

// server/routes/leads.ts
var import_express4 = require("express");
var router4 = (0, import_express4.Router)();
var VALID_STATUSES = /* @__PURE__ */ new Set([
  "NEW",
  "CONTACTED",
  "IN_DISCUSSION",
  "PROPOSAL_SENT",
  "WON",
  "CLOSED"
]);
router4.get("/", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const status = typeof req.query.status === "string" ? req.query.status : void 0;
    const search = typeof req.query.search === "string" ? req.query.search.trim() : void 0;
    const query = {};
    if (status && status !== "ALL") {
      query.status = status;
    }
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      query.$or = [{ fullName: regex }, { email: regex }, { company: regex }];
    }
    const leads = await LeadModel.find(query).sort({ createdAt: -1 });
    return res.status(200).json({
      leads: leads.map((l) => {
        const obj = l.toJSON();
        obj.activities = [...obj.activities || []].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        return obj;
      })
    });
  } catch (err) {
    console.error("Fetch leads error:", err);
    return res.status(500).json({ error: "Failed to fetch inquiries." });
  }
});
router4.post("/", async (req, res) => {
  const limit = checkRateLimit(req, "public_inquiries", 8, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Rate limit exceeded. Please wait ${limit.retryAfterSec}s before submitting again.`
    });
  }
  if (!isDbConnected()) {
    return res.status(503).json({
      error: "Database unavailable. Configure MONGODB_URI on the Express server."
    });
  }
  try {
    const raw = req.body || {};
    if (raw.website_hp && String(raw.website_hp).trim().length > 0) {
      return res.status(400).json({ error: "Spam check rejected submission." });
    }
    const parsed = inquirySchema.safeParse(raw);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid inquiry fields."
      });
    }
    const { fullName, email, phone, company, service, budget, message, source } = parsed.data;
    const currentUser = await getAuthenticatedUser(req);
    let linkedUserId = currentUser ? currentUser.id : null;
    if (!linkedUserId) {
      const matched = await UserModel.findOne({ email }).select("_id").lean();
      if (matched) linkedUserId = String(matched._id);
    }
    const lead = await LeadModel.create({
      userId: linkedUserId,
      fullName,
      email,
      phone: phone || null,
      company: company || null,
      service,
      budget: budget || null,
      message,
      source: source || "contact_form",
      status: "NEW",
      activities: [
        {
          action: "Inquiry Registered",
          notes: `Submitted for ${service}. Budget: ${budget || "Not specified"}.`,
          performedBy: currentUser ? currentUser.email : "Public Contact Form",
          createdAt: /* @__PURE__ */ new Date()
        }
      ]
    });
    try {
      await AuditLogModel.create({
        action: "INQUIRY_SUBMITTED",
        entity: "Lead",
        entityId: String(lead._id),
        performedBy: email,
        details: JSON.stringify({ service, company: company || null })
      });
    } catch {
    }
    return res.status(200).json({
      success: true,
      emailSent: Boolean(process.env.SMTP_HOST),
      message: "Your inquiry has been saved securely to our operations queue.",
      lead: { id: String(lead._id), fullName: lead.fullName, status: lead.status }
    });
  } catch (err) {
    console.error("Inquiry submission error:", err);
    return res.status(500).json({ error: "Unable to save inquiry right now." });
  }
});
router4.patch("/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const { status, assignedTo, notes, newActivityNote } = req.body || {};
    if (status !== void 0 && !VALID_STATUSES.has(status)) {
      return res.status(400).json({ error: "Invalid inquiry status value." });
    }
    const existingLead = await LeadModel.findById(req.params.id);
    if (!existingLead) {
      return res.status(404).json({ error: "Inquiry not found." });
    }
    const oldStatus = existingLead.status;
    if (status !== void 0) existingLead.status = status;
    if (assignedTo !== void 0) existingLead.assignedTo = assignedTo;
    if (notes !== void 0) existingLead.notes = notes;
    if (newActivityNote || status && status !== oldStatus) {
      existingLead.activities.push({
        action: status && status !== oldStatus ? `Status changed to ${status}` : "Admin Note Added",
        notes: newActivityNote || `Status updated from ${oldStatus} to ${status}`,
        performedBy: req.authUser.name,
        createdAt: /* @__PURE__ */ new Date()
      });
    }
    await existingLead.save();
    return res.status(200).json({ success: true, lead: existingLead });
  } catch (err) {
    console.error("Update lead error:", err);
    return res.status(500).json({ error: "Failed to update inquiry." });
  }
});
router4.delete("/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    await LeadModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: "INQUIRY_DELETED",
        entity: "Lead",
        entityId: req.params.id,
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true, message: "Inquiry deleted." });
  } catch {
    return res.status(500).json({ error: "Failed to delete inquiry." });
  }
});
var leads_default = router4;

// server/routes/demos.ts
var import_express5 = require("express");
var router5 = (0, import_express5.Router)();
router5.get("/", requireRole(["ADMIN"]), async (_req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const demos = await DemoRequestModel.find().sort({ createdAt: -1 });
    return res.status(200).json({ demos });
  } catch {
    return res.status(500).json({ error: "Failed to fetch demo requests." });
  }
});
router5.post("/", async (req, res) => {
  const limit = checkRateLimit(req, "public_demo", 6, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({ error: `Too many requests. Wait ${limit.retryAfterSec}s.` });
  }
  if (!isDbConnected()) {
    return res.status(503).json({
      error: "Database unavailable. Configure MONGODB_URI on the Express server."
    });
  }
  try {
    const raw = req.body || {};
    if (raw.website_hp && String(raw.website_hp).trim().length > 0) {
      return res.status(400).json({ error: "Spam detected." });
    }
    const parsed = demoRequestSchema.safeParse(raw);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid demo request fields."
      });
    }
    const d = parsed.data;
    const demo = await DemoRequestModel.create({
      fullName: d.fullName,
      email: d.email,
      phone: d.phone,
      company: d.company || null,
      product: d.product,
      teamSize: d.teamSize || null,
      preferredDate: d.preferredDate || null,
      message: d.message || null,
      status: "PENDING"
    });
    try {
      await AuditLogModel.create({
        action: "DEMO_REQUESTED",
        entity: "DemoRequest",
        entityId: String(demo._id),
        performedBy: d.email,
        details: JSON.stringify({ product: d.product })
      });
    } catch {
    }
    return res.status(201).json({ success: true, demo });
  } catch {
    return res.status(500).json({ error: "Failed to register demo request." });
  }
});
router5.patch("/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const parsed = demoPatchSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid demo update payload."
      });
    }
    const { status, notes } = parsed.data;
    const updated = await DemoRequestModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...status !== void 0 && { status },
          ...notes !== void 0 && { notes }
        }
      },
      { returnDocument: "after" }
    );
    if (!updated) return res.status(404).json({ error: "Demo request not found." });
    return res.status(200).json({ success: true, demo: updated });
  } catch {
    return res.status(500).json({ error: "Failed to update demo request." });
  }
});
router5.delete("/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    await DemoRequestModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: "Demo request removed." });
  } catch {
    return res.status(500).json({ error: "Failed to delete demo request." });
  }
});
var demos_default = router5;

// server/routes/applications.ts
var import_fs2 = __toESM(require("fs"));
var import_express6 = require("express");
var import_multer = __toESM(require("multer"));

// server/lib/storage.ts
var import_fs = __toESM(require("fs"));
var import_path = __toESM(require("path"));
var import_crypto2 = __toESM(require("crypto"));
var MAX_RESUME_BYTES = 5 * 1024 * 1024;
var MAX_DOCUMENT_BYTES = 10 * 1024 * 1024;
var RESUME_EXT = /* @__PURE__ */ new Set([".pdf", ".doc", ".docx"]);
var RESUME_MIMES = /* @__PURE__ */ new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/octet-stream"
]);
var DOC_EXT = /* @__PURE__ */ new Set([".pdf", ".doc", ".docx", ".png", ".jpg", ".jpeg", ".txt"]);
var DOC_EXT_TO_MIME = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".txt": "text/plain; charset=utf-8"
};
var DOC_MIMES = /* @__PURE__ */ new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
  "text/plain",
  "application/octet-stream"
]);
function isServerlessRuntime() {
  return Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
}
function getResumeStorageDir() {
  const baseDir = isServerlessRuntime() ? "/tmp/adimire-resumes" : import_path.default.resolve(process.cwd(), "storage", "resumes");
  if (!import_fs.default.existsSync(baseDir)) {
    import_fs.default.mkdirSync(baseDir, { recursive: true });
  }
  return baseDir;
}
function getDocumentStorageDir() {
  const baseDir = isServerlessRuntime() ? "/tmp/adimire-documents" : import_path.default.resolve(process.cwd(), "storage", "documents");
  if (!import_fs.default.existsSync(baseDir)) {
    import_fs.default.mkdirSync(baseDir, { recursive: true });
  }
  return baseDir;
}
function matchesMagicBytes(buf, ext) {
  if (ext === ".txt") {
    if (buf.length === 0) return false;
    for (let i = 0; i < Math.min(buf.length, 4096); i++) {
      if (buf[i] === 0) return false;
    }
    return true;
  }
  if (buf.length < 4) return false;
  if (ext === ".pdf") {
    return buf.subarray(0, 4).toString("ascii") === "%PDF";
  }
  if (ext === ".docx") {
    return buf[0] === 80 && buf[1] === 75 && buf[2] === 3 && buf[3] === 4;
  }
  if (ext === ".doc") {
    return buf[0] === 208 && buf[1] === 207 && buf[2] === 17 && buf[3] === 224;
  }
  if (ext === ".png") {
    return buf[0] === 137 && buf[1] === 80 && buf[2] === 78 && buf[3] === 71;
  }
  if (ext === ".jpg" || ext === ".jpeg") {
    return buf[0] === 255 && buf[1] === 216 && buf[2] === 255;
  }
  return false;
}
function saveValidatedResumeBuffer(file) {
  if (!file.buffer || file.size === 0) {
    throw new Error("Uploaded resume file is empty.");
  }
  if (file.size > MAX_RESUME_BYTES) {
    throw new Error("Resume file exceeds the 5 MB limit.");
  }
  const originalName = import_path.default.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, "_");
  const ext = import_path.default.extname(originalName).toLowerCase();
  if (!RESUME_EXT.has(ext)) {
    throw new Error("Invalid file type. Only .pdf, .doc, and .docx files are accepted.");
  }
  const mimeType = (file.mimetype || "application/octet-stream").split(";")[0].trim();
  if (!RESUME_MIMES.has(mimeType)) {
    throw new Error("Unsupported file MIME type for resume upload.");
  }
  if (!matchesMagicBytes(file.buffer, ext)) {
    throw new Error("File contents do not match a valid PDF, DOC, or DOCX signature.");
  }
  const storedFileName = `${import_crypto2.default.randomUUID()}${ext}`;
  const targetPath = import_path.default.join(getResumeStorageDir(), storedFileName);
  import_fs.default.writeFileSync(targetPath, file.buffer);
  return {
    storedFileName,
    originalName,
    mimeType: ext === ".pdf" ? "application/pdf" : mimeType,
    size: file.size
  };
}
function resolveSafeResumePath(storedFileName) {
  const sanitized = import_path.default.basename(storedFileName);
  if (sanitized !== storedFileName || !/^[a-f0-9-]+\.(pdf|doc|docx)$/i.test(sanitized)) {
    return null;
  }
  const fullPath = import_path.default.join(getResumeStorageDir(), sanitized);
  return import_fs.default.existsSync(fullPath) ? fullPath : null;
}
function saveValidatedDocumentBuffer(file) {
  if (!file.buffer || file.size === 0) {
    throw new Error("Uploaded document file is empty.");
  }
  if (file.size > MAX_DOCUMENT_BYTES) {
    throw new Error("Document file exceeds the 10 MB limit.");
  }
  const originalName = import_path.default.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, "_");
  const ext = import_path.default.extname(originalName).toLowerCase();
  if (!DOC_EXT.has(ext)) {
    throw new Error(
      "Invalid file type. Allowed formats: .pdf, .doc, .docx, .png, .jpg, .jpeg, .txt."
    );
  }
  const mimeType = (file.mimetype || "application/octet-stream").split(";")[0].trim();
  if (!DOC_MIMES.has(mimeType)) {
    throw new Error("Unsupported MIME type for document upload.");
  }
  if (!matchesMagicBytes(file.buffer, ext)) {
    throw new Error("File signature does not match a valid PDF, Office, image, or text document.");
  }
  const storedFileName = `${import_crypto2.default.randomUUID()}${ext}`;
  const targetPath = import_path.default.join(getDocumentStorageDir(), storedFileName);
  import_fs.default.writeFileSync(targetPath, file.buffer);
  return {
    storedFileName,
    originalName,
    mimeType: DOC_EXT_TO_MIME[ext] || mimeType,
    size: file.size
  };
}
function resolveSafeDocumentPath(storedFileName) {
  const sanitized = import_path.default.basename(storedFileName);
  if (sanitized !== storedFileName || !/^[a-f0-9-]+\.(pdf|doc|docx|png|jpg|jpeg|txt)$/i.test(sanitized)) {
    return null;
  }
  const fullPath = import_path.default.join(getDocumentStorageDir(), sanitized);
  return import_fs.default.existsSync(fullPath) ? fullPath : null;
}
function deleteStoredDocumentFile(storedFileName) {
  const diskPath = resolveSafeDocumentPath(storedFileName);
  if (diskPath) {
    try {
      import_fs.default.unlinkSync(diskPath);
    } catch {
    }
  }
}

// server/routes/applications.ts
var router6 = (0, import_express6.Router)();
var upload = (0, import_multer.default)({
  storage: import_multer.default.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }
});
var VALID_APP_STATUSES = /* @__PURE__ */ new Set([
  "PENDING",
  "REVIEWING",
  "INTERVIEW",
  "ACCEPTED",
  "REJECTED"
]);
router6.get("/", requireRole(["ADMIN"]), async (_req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const applications = await JobApplicationModel.find().populate("careerId", "title department slug type location").sort({ createdAt: -1 });
    const formatted = applications.map((app2) => {
      const obj = app2.toJSON();
      const careerDoc = obj.careerId && typeof obj.careerId === "object" ? obj.careerId : null;
      return {
        ...obj,
        careerId: careerDoc ? careerDoc.id : obj.careerId,
        career: careerDoc
      };
    });
    return res.status(200).json({ applications: formatted });
  } catch {
    return res.status(500).json({ error: "Failed to load job applications." });
  }
});
router6.post("/", upload.single("resumeFile"), async (req, res) => {
  const limit = checkRateLimit(req, "public_applications", 6, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many submissions. Please wait ${limit.retryAfterSec}s.`
    });
  }
  if (!isDbConnected()) {
    return res.status(503).json({
      error: "Database unavailable. Configure MONGODB_URI on the Express server."
    });
  }
  try {
    const body = req.body || {};
    const payload = {
      careerId: String(body.careerId || ""),
      fullName: String(body.fullName || ""),
      email: String(body.email || ""),
      phone: String(body.phone || ""),
      portfolioUrl: String(body.portfolioUrl || ""),
      resumeText: String(body.resumeText || ""),
      coverLetter: String(body.coverLetter || ""),
      website_hp: String(body.website_hp || "")
    };
    if (payload.website_hp.trim().length > 0) {
      return res.status(400).json({ error: "Spam check rejected submission." });
    }
    const parsed = applicationJsonSchema.safeParse(payload);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid application input."
      });
    }
    const career = await CareerOpeningModel.findById(parsed.data.careerId).select("title isActive").lean();
    if (!career || !career.isActive) {
      return res.status(400).json({
        error: "Selected role is no longer accepting applications."
      });
    }
    let resumeMeta = null;
    if (req.file) {
      try {
        resumeMeta = saveValidatedResumeBuffer(req.file);
      } catch (fileErr) {
        return res.status(400).json({
          error: fileErr instanceof Error ? fileErr.message : "Invalid resume upload."
        });
      }
    }
    const application = await JobApplicationModel.create({
      careerId: career._id,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      portfolioUrl: parsed.data.portfolioUrl || null,
      resumeText: parsed.data.resumeText || null,
      resumeFileName: resumeMeta?.originalName || null,
      resumeFilePath: resumeMeta?.storedFileName || null,
      resumeMimeType: resumeMeta?.mimeType || null,
      resumeSize: resumeMeta?.size || null,
      coverLetter: parsed.data.coverLetter || null,
      status: "PENDING"
    });
    try {
      await AuditLogModel.create({
        action: "JOB_APPLICATION_SUBMITTED",
        entity: "JobApplication",
        entityId: String(application._id),
        performedBy: parsed.data.email,
        details: JSON.stringify({
          careerId: String(career._id),
          role: career.title,
          hasResumeFile: Boolean(resumeMeta)
        })
      });
    } catch {
    }
    return res.status(201).json({
      success: true,
      emailSent: Boolean(process.env.SMTP_HOST),
      message: "Application submitted successfully to our hiring team.",
      application: {
        id: String(application._id),
        fullName: application.fullName,
        resumeFileName: application.resumeFileName,
        status: application.status
      }
    });
  } catch (err) {
    console.error("Application submission error:", err);
    return res.status(500).json({ error: "Unable to submit application." });
  }
});
router6.patch("/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const { status, notes } = req.body || {};
    if (status !== void 0 && !VALID_APP_STATUSES.has(status)) {
      return res.status(400).json({ error: "Invalid application status." });
    }
    const updated = await JobApplicationModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...status !== void 0 && { status },
          ...notes !== void 0 && { notes: String(notes) }
        }
      },
      { returnDocument: "after" }
    );
    if (!updated) return res.status(404).json({ error: "Application not found." });
    try {
      await AuditLogModel.create({
        action: "APPLICATION_UPDATED",
        entity: "JobApplication",
        entityId: String(updated._id),
        performedBy: req.authUser.email,
        details: JSON.stringify({ status: updated.status })
      });
    } catch {
    }
    return res.status(200).json({ success: true, application: updated });
  } catch {
    return res.status(500).json({ error: "Failed to update application." });
  }
});
router6.delete("/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    await JobApplicationModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: "Failed to delete application." });
  }
});
router6.get("/:id/resume", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const application = await JobApplicationModel.findById(req.params.id).select("resumeFileName resumeFilePath resumeMimeType").lean();
    if (!application || !application.resumeFilePath) {
      return res.status(404).json({ error: "Resume file not found." });
    }
    const diskPath = resolveSafeResumePath(application.resumeFilePath);
    if (!diskPath) {
      return res.status(404).json({ error: "Resume file is unavailable in storage." });
    }
    const fileBuffer = import_fs2.default.readFileSync(diskPath);
    const safeDownloadName = (application.resumeFileName || "candidate-resume.pdf").replace(
      /[^a-zA-Z0-9._-]/g,
      "_"
    );
    res.setHeader("Content-Type", application.resumeMimeType || "application/octet-stream");
    res.setHeader("Content-Disposition", `attachment; filename="${safeDownloadName}"`);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "private, no-store");
    return res.status(200).send(fileBuffer);
  } catch (err) {
    console.error("Resume download error:", err);
    return res.status(500).json({ error: "Unable to retrieve resume file." });
  }
});
var applications_default = router6;

// server/routes/dashboard.ts
var import_fs3 = __toESM(require("fs"));
var import_express7 = require("express");
var import_bcryptjs3 = __toESM(require("bcryptjs"));
var import_multer2 = __toESM(require("multer"));
var router7 = (0, import_express7.Router)();
var upload2 = (0, import_multer2.default)({
  storage: import_multer2.default.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }
});
router7.get("/overview", requireAuth, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const user = req.authUser;
    const [inquiries, projectUpdates, documentsCount, openTicketsCount] = await Promise.all([
      LeadModel.find({ $or: [{ userId: user.id }, { email: user.email }] }).sort({ createdAt: -1 }),
      ProjectUpdateModel.find({ userId: user.id }).sort({ updatedAt: -1 }),
      ClientDocumentModel.countDocuments({ userId: user.id }),
      SupportTicketModel.countDocuments({
        userId: user.id,
        status: { $in: ["OPEN", "IN_PROGRESS", "WAITING_CLIENT"] }
      })
    ]);
    return res.status(200).json({
      inquiries,
      projectUpdates,
      documentsCount,
      openTicketsCount
    });
  } catch {
    return res.status(500).json({ error: "Failed to load dashboard overview." });
  }
});
router7.get("/projects", requireAuth, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const updates = await ProjectUpdateModel.find({ userId: req.authUser.id }).sort({
      updatedAt: -1
    });
    return res.status(200).json({ updates });
  } catch {
    return res.status(500).json({ error: "Failed to load project milestones." });
  }
});
router7.get("/inquiries", requireAuth, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const user = req.authUser;
    const [inquiries, projectUpdates] = await Promise.all([
      LeadModel.find({ $or: [{ userId: user.id }, { email: user.email }] }).sort({
        createdAt: -1
      }),
      ProjectUpdateModel.find({ userId: user.id }).sort({ updatedAt: -1 })
    ]);
    return res.status(200).json({
      inquiries: inquiries.map((l) => {
        const obj = l.toJSON();
        obj.activities = [...obj.activities || []].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        return obj;
      }),
      projectUpdates
    });
  } catch {
    return res.status(500).json({ error: "Failed to load dashboard data." });
  }
});
router7.get("/profile", requireAuth, async (req, res) => {
  const user = req.authUser;
  return res.status(200).json({
    profile: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      phone: user.phone,
      company: user.company,
      jobTitle: user.jobTitle,
      bio: user.bio,
      emailVerified: user.emailVerified
    }
  });
});
router7.patch("/profile", requireAuth, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const user = req.authUser;
    const raw = req.body || {};
    if ("role" in raw && raw.role !== user.role) {
      return res.status(403).json({ error: "Forbidden: users cannot modify their own role." });
    }
    const parsed = profileUpdateSchema.safeParse(raw);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid profile update input."
      });
    }
    const updated = await UserModel.findByIdAndUpdate(
      user.id,
      {
        $set: {
          name: parsed.data.name,
          phone: parsed.data.phone ?? null,
          company: parsed.data.company ?? null,
          jobTitle: parsed.data.jobTitle ?? null,
          bio: parsed.data.bio ?? null
        }
      },
      {
        returnDocument: "after",
        select: "email name role phone company jobTitle bio emailVerified"
      }
    );
    return res.status(200).json({ success: true, profile: updated });
  } catch {
    return res.status(500).json({ error: "Unable to update profile." });
  }
});
router7.post("/password", requireAuth, async (req, res) => {
  const limit = checkRateLimit(req, "dashboard_password", 5, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many password attempts. Wait ${limit.retryAfterSec}s.`
    });
  }
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const user = req.authUser;
    const parsed = changePasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid password input."
      });
    }
    const dbUser = await UserModel.findById(user.id).select("passwordHash");
    if (!dbUser) {
      return res.status(404).json({ error: "Account not found." });
    }
    const currentMatches = await import_bcryptjs3.default.compare(
      parsed.data.currentPassword,
      dbUser.passwordHash
    );
    if (!currentMatches) {
      return res.status(400).json({ error: "Current password is incorrect." });
    }
    const newHash = await import_bcryptjs3.default.hash(parsed.data.newPassword, 12);
    await Promise.all([
      UserModel.findByIdAndUpdate(user.id, { $set: { passwordHash: newHash } }),
      AuditLogModel.create({
        action: "PASSWORD_CHANGED",
        entity: "User",
        entityId: user.id,
        performedBy: user.email
      })
    ]);
    return res.status(200).json({
      success: true,
      message: "Your password has been updated securely."
    });
  } catch (err) {
    console.error("Change password error:", err);
    return res.status(500).json({ error: "Unable to update password right now." });
  }
});
router7.get("/documents", requireAuth, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const user = req.authUser;
    const requestedUserId = typeof req.query.userId === "string" ? req.query.userId.trim() : "";
    const query = user.role === "ADMIN" ? requestedUserId ? { userId: requestedUserId } : {} : { userId: user.id };
    const docs = await ClientDocumentModel.find(query).populate("userId", "name email company").sort({ createdAt: -1 });
    const documents = docs.map((d) => {
      const obj = d.toJSON();
      const userObj = obj.userId && typeof obj.userId === "object" ? obj.userId : null;
      return {
        ...obj,
        userId: userObj ? userObj.id : obj.userId,
        user: userObj
      };
    });
    return res.status(200).json({ documents });
  } catch {
    return res.status(500).json({ error: "Failed to load documents." });
  }
});
router7.post("/documents", requireAuth, upload2.single("file"), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const user = req.authUser;
    const body = req.body || {};
    const metaParsed = clientDocumentMetaSchema.safeParse({
      userId: String(body.userId || ""),
      projectName: String(body.projectName || ""),
      title: String(body.title || ""),
      category: String(body.category || "DELIVERABLE"),
      notes: String(body.notes || "")
    });
    if (!metaParsed.success) {
      return res.status(400).json({
        error: metaParsed.error.issues[0]?.message || "Invalid document metadata."
      });
    }
    if (!req.file) {
      return res.status(400).json({ error: "Please select a document file to upload." });
    }
    const targetUserId = user.role === "ADMIN" && metaParsed.data.userId ? metaParsed.data.userId : user.id;
    const targetUser = await UserModel.findById(targetUserId).select("name email company").lean();
    if (!targetUser) {
      return res.status(404).json({ error: "Target client account not found." });
    }
    let savedFile;
    try {
      savedFile = saveValidatedDocumentBuffer(req.file);
    } catch (fileErr) {
      return res.status(400).json({
        error: fileErr instanceof Error ? fileErr.message : "Invalid file upload."
      });
    }
    const document = await ClientDocumentModel.create({
      userId: targetUserId,
      projectName: metaParsed.data.projectName,
      title: metaParsed.data.title,
      category: metaParsed.data.category,
      fileName: savedFile.originalName,
      storedFileName: savedFile.storedFileName,
      mimeType: savedFile.mimeType,
      fileSize: savedFile.size,
      uploadedBy: user.email,
      uploadedByRole: user.role === "ADMIN" ? "ADMIN" : "CLIENT",
      notes: metaParsed.data.notes || null
    });
    try {
      await AuditLogModel.create({
        action: "DOCUMENT_UPLOADED",
        entity: "ClientDocument",
        entityId: String(document._id),
        performedBy: user.email,
        details: JSON.stringify({
          targetUserId,
          fileName: document.fileName,
          category: document.category
        })
      });
    } catch {
    }
    const jsonDoc = {
      ...document.toJSON(),
      user: {
        id: String(targetUser._id),
        name: targetUser.name,
        email: targetUser.email,
        company: targetUser.company || null
      }
    };
    return res.status(201).json({ success: true, document: jsonDoc });
  } catch (err) {
    console.error("Document upload error:", err);
    return res.status(500).json({ error: "Failed to upload document." });
  }
});
router7.get("/documents/:id", requireAuth, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const user = req.authUser;
    const doc = await ClientDocumentModel.findById(req.params.id).lean();
    if (!doc) return res.status(404).json({ error: "Document not found." });
    if (String(doc.userId) !== user.id && user.role !== "ADMIN") {
      return res.status(403).json({
        error: "Forbidden: you do not have access to this document."
      });
    }
    const diskPath = resolveSafeDocumentPath(doc.storedFileName);
    if (!diskPath) {
      return res.status(404).json({ error: "Document file is unavailable in storage." });
    }
    const fileBuffer = import_fs3.default.readFileSync(diskPath);
    const safeDownloadName = doc.fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
    res.setHeader("Content-Type", doc.mimeType || "application/octet-stream");
    res.setHeader("Content-Disposition", `attachment; filename="${safeDownloadName}"`);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "private, no-store");
    return res.status(200).send(fileBuffer);
  } catch (err) {
    console.error("Document download error:", err);
    return res.status(500).json({ error: "Unable to retrieve document." });
  }
});
router7.delete("/documents/:id", requireAuth, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const user = req.authUser;
    const doc = await ClientDocumentModel.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: "Document not found." });
    const canDelete = user.role === "ADMIN" || String(doc.userId) === user.id && doc.uploadedByRole === "CLIENT";
    if (!canDelete) {
      return res.status(403).json({
        error: "Forbidden: only administrators or the uploading client can delete this file."
      });
    }
    await ClientDocumentModel.findByIdAndDelete(doc._id);
    deleteStoredDocumentFile(doc.storedFileName);
    try {
      await AuditLogModel.create({
        action: "DOCUMENT_DELETED",
        entity: "ClientDocument",
        entityId: String(doc._id),
        performedBy: user.email,
        details: JSON.stringify({ fileName: doc.fileName })
      });
    } catch {
    }
    return res.status(200).json({ success: true, message: "Document deleted." });
  } catch {
    return res.status(500).json({ error: "Failed to delete document." });
  }
});
var dashboard_default = router7;

// server/routes/support.ts
var import_express8 = require("express");
var router8 = (0, import_express8.Router)();
function formatTicket(doc) {
  const obj = doc.toJSON();
  const userObj = obj.userId && typeof obj.userId === "object" ? obj.userId : null;
  return {
    ...obj,
    userId: userObj ? userObj.id : obj.userId,
    user: userObj
  };
}
router8.get("/", requireAuth, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const user = req.authUser;
    const status = typeof req.query.status === "string" ? req.query.status.trim() : "";
    const priority = typeof req.query.priority === "string" ? req.query.priority.trim() : "";
    const query = {};
    if (user.role !== "ADMIN") {
      query.userId = user.id;
    }
    if (status && status !== "ALL") {
      query.status = status;
    }
    if (priority && priority !== "ALL") {
      query.priority = priority;
    }
    const tickets = await SupportTicketModel.find(query).populate("userId", "name email company").sort({ updatedAt: -1 });
    return res.status(200).json({ tickets: tickets.map(formatTicket) });
  } catch {
    return res.status(500).json({ error: "Failed to load support tickets." });
  }
});
router8.post("/", requireAuth, async (req, res) => {
  const limit = checkRateLimit(req, "support_ticket_create", 10, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({
      error: `Too many requests. Please wait ${limit.retryAfterSec}s.`
    });
  }
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const user = req.authUser;
    const parsed = supportTicketSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid support request input."
      });
    }
    const d = parsed.data;
    const ticket = await SupportTicketModel.create({
      userId: user.id,
      subject: d.subject,
      category: d.category,
      priority: d.priority,
      status: "OPEN",
      description: d.description,
      replies: []
    });
    const userDoc = await UserModel.findById(user.id).select("name email company").lean();
    try {
      await AuditLogModel.create({
        action: "SUPPORT_TICKET_CREATED",
        entity: "SupportTicket",
        entityId: String(ticket._id),
        performedBy: user.email,
        details: JSON.stringify({ category: d.category, priority: d.priority })
      });
    } catch {
    }
    return res.status(201).json({
      success: true,
      ticket: {
        ...ticket.toJSON(),
        user: userDoc ? {
          id: String(userDoc._id),
          name: userDoc.name,
          email: userDoc.email,
          company: userDoc.company || null
        } : null
      }
    });
  } catch (err) {
    console.error("Support ticket create error:", err);
    return res.status(500).json({ error: "Failed to create support request." });
  }
});
router8.get("/:id", requireAuth, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const user = req.authUser;
    const ticket = await SupportTicketModel.findById(req.params.id).populate(
      "userId",
      "name email company"
    );
    if (!ticket) return res.status(404).json({ error: "Support ticket not found." });
    const formatted = formatTicket(ticket);
    if (String(formatted.userId) !== user.id && user.role !== "ADMIN") {
      return res.status(403).json({ error: "Forbidden." });
    }
    return res.status(200).json({ ticket: formatted });
  } catch {
    return res.status(500).json({ error: "Failed to load support ticket." });
  }
});
router8.patch("/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const parsed = supportPatchSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid ticket update payload."
      });
    }
    const d = parsed.data;
    const ticket = await SupportTicketModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...d.status !== void 0 && { status: d.status },
          ...d.priority !== void 0 && { priority: d.priority },
          ...d.adminNotes !== void 0 && { adminNotes: d.adminNotes }
        }
      },
      { returnDocument: "after" }
    ).populate("userId", "name email company");
    if (!ticket) return res.status(404).json({ error: "Support ticket not found." });
    try {
      await AuditLogModel.create({
        action: "SUPPORT_TICKET_UPDATED",
        entity: "SupportTicket",
        entityId: String(ticket._id),
        performedBy: req.authUser.email,
        details: JSON.stringify({ status: ticket.status, priority: ticket.priority })
      });
    } catch {
    }
    return res.status(200).json({ success: true, ticket: formatTicket(ticket) });
  } catch {
    return res.status(500).json({ error: "Failed to update support ticket." });
  }
});
router8.delete("/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    await SupportTicketModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: "SUPPORT_TICKET_DELETED",
        entity: "SupportTicket",
        entityId: req.params.id,
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true, message: "Support ticket removed." });
  } catch {
    return res.status(500).json({ error: "Failed to delete support ticket." });
  }
});
router8.post("/:id/replies", requireAuth, async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const user = req.authUser;
    const ticket = await SupportTicketModel.findById(req.params.id);
    if (!ticket) return res.status(404).json({ error: "Support ticket not found." });
    if (String(ticket.userId) !== user.id && user.role !== "ADMIN") {
      return res.status(403).json({ error: "Forbidden." });
    }
    const parsed = supportReplySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid reply message."
      });
    }
    const nextStatus = user.role === "ADMIN" && ticket.status === "OPEN" ? "IN_PROGRESS" : user.role !== "ADMIN" && ticket.status === "WAITING_CLIENT" ? "IN_PROGRESS" : void 0;
    if (nextStatus) {
      ticket.status = nextStatus;
    }
    ticket.replies.push({
      authorId: user.id,
      authorName: user.name,
      authorRole: user.role,
      message: parsed.data.message,
      createdAt: /* @__PURE__ */ new Date()
    });
    await ticket.save();
    const createdReply = ticket.replies[ticket.replies.length - 1];
    return res.status(201).json({
      success: true,
      reply: createdReply.toJSON ? createdReply.toJSON() : createdReply
    });
  } catch {
    return res.status(500).json({ error: "Failed to post support reply." });
  }
});
var support_default = router8;

// server/routes/admin.ts
var import_express9 = require("express");
var router9 = (0, import_express9.Router)();
router9.get("/overview", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const isAdmin = req.authUser.role === "ADMIN";
    const [
      usersCount,
      leadsCount,
      newLeadsCount,
      demosCount,
      servicesCount,
      portfolioCount,
      blogsCount,
      careersCount,
      applicationsCount,
      openTicketsCount,
      documentsCount,
      testimonialsCount,
      mediaCount,
      recentLeads,
      recentLogs
    ] = await Promise.all([
      isAdmin ? UserModel.countDocuments() : Promise.resolve(0),
      isAdmin ? LeadModel.countDocuments() : Promise.resolve(0),
      isAdmin ? LeadModel.countDocuments({ status: "NEW" }) : Promise.resolve(0),
      isAdmin ? DemoRequestModel.countDocuments() : Promise.resolve(0),
      ServiceModel.countDocuments(),
      ProjectModel.countDocuments(),
      BlogPostModel.countDocuments(),
      isAdmin ? CareerOpeningModel.countDocuments({ isActive: true }) : Promise.resolve(0),
      isAdmin ? JobApplicationModel.countDocuments() : Promise.resolve(0),
      isAdmin ? SupportTicketModel.countDocuments({
        status: { $in: ["OPEN", "IN_PROGRESS", "WAITING_CLIENT"] }
      }) : Promise.resolve(0),
      isAdmin ? ClientDocumentModel.countDocuments() : Promise.resolve(0),
      TestimonialModel.countDocuments(),
      MediaAssetModel.countDocuments(),
      isAdmin ? LeadModel.find().sort({ createdAt: -1 }).limit(5) : Promise.resolve([]),
      isAdmin ? AuditLogModel.find().sort({ createdAt: -1 }).limit(8) : Promise.resolve([])
    ]);
    return res.status(200).json({
      stats: {
        usersCount,
        leadsCount,
        newLeadsCount,
        demosCount,
        servicesCount,
        portfolioCount,
        blogsCount,
        careersCount,
        applicationsCount,
        openTicketsCount,
        documentsCount,
        testimonialsCount,
        mediaCount
      },
      recentLeads,
      recentLogs
    });
  } catch {
    return res.status(500).json({ error: "Failed to load admin overview." });
  }
});
router9.get("/users", requireRole(["ADMIN"]), async (_req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const [docs, leadAgg, updateAgg] = await Promise.all([
      UserModel.find().select("email name role company phone jobTitle emailVerified isActive createdAt").sort({ createdAt: -1 }),
      LeadModel.aggregate([
        { $match: { userId: { $ne: null } } },
        { $group: { _id: "$userId", count: { $sum: 1 } } }
      ]),
      ProjectUpdateModel.aggregate([{ $group: { _id: "$userId", count: { $sum: 1 } } }])
    ]);
    const leadCounts = /* @__PURE__ */ new Map();
    leadAgg.forEach((r) => leadCounts.set(String(r._id), Number(r.count)));
    const updateCounts = /* @__PURE__ */ new Map();
    updateAgg.forEach((r) => updateCounts.set(String(r._id), Number(r.count)));
    const users = docs.map((u) => {
      const obj = u.toJSON();
      return {
        ...obj,
        _count: {
          inquiries: leadCounts.get(obj.id) || 0,
          projectUpdates: updateCounts.get(obj.id) || 0
        }
      };
    });
    return res.status(200).json({ users });
  } catch {
    return res.status(500).json({ error: "Failed to load user directory." });
  }
});
router9.patch("/users/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const currentAdmin = req.authUser;
    const parsed = userRoleUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid user update."
      });
    }
    if (req.params.id === currentAdmin.id) {
      if (parsed.data.role !== void 0 && parsed.data.role !== currentAdmin.role) {
        return res.status(400).json({
          error: "Administrators cannot modify their own role."
        });
      }
      if (parsed.data.isActive === false) {
        return res.status(400).json({
          error: "Administrators cannot deactivate their own active account."
        });
      }
    }
    const updated = await UserModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...parsed.data.role !== void 0 && { role: parsed.data.role },
          ...parsed.data.isActive !== void 0 && { isActive: parsed.data.isActive }
        }
      },
      { returnDocument: "after", select: "email name role isActive" }
    );
    if (!updated) return res.status(404).json({ error: "User not found." });
    try {
      await AuditLogModel.create({
        action: "USER_PERMISSIONS_UPDATED",
        entity: "User",
        entityId: String(updated._id),
        performedBy: currentAdmin.email,
        details: JSON.stringify({
          targetEmail: updated.email,
          role: updated.role,
          isActive: updated.isActive
        })
      });
    } catch {
    }
    return res.status(200).json({ success: true, user: updated });
  } catch {
    return res.status(500).json({ error: "Unable to update user." });
  }
});
router9.delete("/users/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  const currentAdmin = req.authUser;
  if (req.params.id === currentAdmin.id) {
    return res.status(400).json({ error: "Administrators cannot delete their own account." });
  }
  try {
    await UserModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: "USER_DELETED",
        entity: "User",
        entityId: req.params.id,
        performedBy: currentAdmin.email
      });
    } catch {
    }
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: "Failed to delete user." });
  }
});
router9.get("/project-updates", requireRole(["ADMIN"]), async (_req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const docs = await ProjectUpdateModel.find().populate("userId", "name email company").sort({ createdAt: -1 });
    const updates = docs.map((u) => {
      const obj = u.toJSON();
      const userObj = obj.userId && typeof obj.userId === "object" ? obj.userId : null;
      return {
        ...obj,
        userId: userObj ? userObj.id : obj.userId,
        user: userObj
      };
    });
    return res.status(200).json({ updates });
  } catch {
    return res.status(500).json({ error: "Failed to load project updates." });
  }
});
router9.post("/project-updates", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const parsed = projectUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid project update data."
      });
    }
    const d = parsed.data;
    const progress = d.status === "DELIVERED" ? 100 : d.progress;
    const update = await ProjectUpdateModel.create({
      userId: d.userId,
      projectName: d.projectName,
      status: d.status,
      milestone: d.milestone,
      summary: d.summary,
      progress,
      updatedBy: req.authUser.name
    });
    try {
      await AuditLogModel.create({
        action: "PROJECT_UPDATE_PUBLISHED",
        entity: "ProjectUpdate",
        entityId: String(update._id),
        performedBy: req.authUser.email,
        details: JSON.stringify({
          projectName: update.projectName,
          status: update.status,
          progress: update.progress
        })
      });
    } catch {
    }
    return res.status(201).json({ success: true, update });
  } catch {
    return res.status(500).json({ error: "Failed to publish project update." });
  }
});
router9.patch("/project-updates/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const parsed = projectUpdatePatchSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid project update payload."
      });
    }
    const d = parsed.data;
    const resolvedProgress = d.status === "DELIVERED" && d.progress === void 0 ? 100 : d.progress;
    const doc = await ProjectUpdateModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...d.projectName !== void 0 && { projectName: d.projectName },
          ...d.status !== void 0 && { status: d.status },
          ...d.milestone !== void 0 && { milestone: d.milestone },
          ...d.summary !== void 0 && { summary: d.summary },
          ...resolvedProgress !== void 0 && { progress: resolvedProgress },
          updatedBy: req.authUser.name
        }
      },
      { returnDocument: "after" }
    ).populate("userId", "name email company");
    if (!doc) return res.status(404).json({ error: "Milestone not found." });
    const obj = doc.toJSON();
    const userObj = obj.userId && typeof obj.userId === "object" ? obj.userId : null;
    return res.status(200).json({
      success: true,
      update: { ...obj, userId: userObj ? userObj.id : obj.userId, user: userObj }
    });
  } catch {
    return res.status(500).json({ error: "Failed to update milestone." });
  }
});
router9.delete("/project-updates/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    await ProjectUpdateModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: "PROJECT_UPDATE_DELETED",
        entity: "ProjectUpdate",
        entityId: req.params.id,
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true, message: "Milestone removed." });
  } catch {
    return res.status(500).json({ error: "Failed to delete milestone." });
  }
});
var admin_default = router9;

// server/routes/settings.ts
var import_express10 = require("express");
var router10 = (0, import_express10.Router)();
var CONTENT_SETTING_KEYS = /* @__PURE__ */ new Set([
  "meta_description",
  "seo_keywords",
  "og_title",
  "og_description",
  "og_image",
  "home_badge",
  "home_headline_prefix",
  "home_headline_highlight",
  "home_headline_suffix",
  "home_subheadline",
  "home_primary_cta",
  "home_secondary_cta",
  "home_cta_title_prefix",
  "home_cta_title_highlight",
  "home_cta_title_suffix",
  "home_cta_subtitle",
  "about_badge",
  "about_headline_prefix",
  "about_headline_highlight",
  "about_headline_suffix",
  "about_intro",
  "about_mission_title",
  "about_mission_body",
  "about_craft_title",
  "about_craft_body"
]);
var SYSTEM_SETTING_KEYS = /* @__PURE__ */ new Set([
  "site_title",
  "site_tagline",
  "contact_email",
  "contact_phone",
  "office_address",
  "website_url",
  "announcement_banner",
  "social_whatsapp",
  "social_linkedin",
  "social_github",
  "social_twitter",
  "social_instagram",
  "footer_description",
  "footer_copyright"
]);
var ALL_SETTING_KEYS = /* @__PURE__ */ new Set([...SYSTEM_SETTING_KEYS, ...CONTENT_SETTING_KEYS]);
async function persistSettings(body, allowedKeys, performedBy) {
  for (const [key, value] of Object.entries(body)) {
    if (allowedKeys.has(key) && typeof value === "string") {
      await SiteSettingModel.findOneAndUpdate(
        { key },
        { $set: { key, value: value.trim().slice(0, 2e3) } },
        { upsert: true, returnDocument: "after" }
      );
    }
  }
  try {
    await AuditLogModel.create({
      action: "SETTINGS_UPDATED",
      entity: "SiteSetting",
      performedBy
    });
  } catch {
  }
}
router10.get("/", async (_req, res) => {
  try {
    const settingsMap = {};
    SEED_SETTINGS.forEach((s) => {
      settingsMap[s.key] = s.value;
    });
    if (!isDbConnected()) {
      return res.status(200).json({ settings: settingsMap });
    }
    const settings = await SiteSettingModel.find();
    settings.forEach((s) => {
      settingsMap[s.key] = s.value;
    });
    return res.status(200).json({ settings: settingsMap });
  } catch {
    return res.status(500).json({ error: "Failed to load site settings." });
  }
});
router10.post("/", requireRole(["ADMIN"]), async (req, res) => {
  const limit = checkRateLimit(req, "admin_settings_write", 25, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({ error: `Rate limit exceeded. Wait ${limit.retryAfterSec}s.` });
  }
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    await persistSettings(
      req.body || {},
      ALL_SETTING_KEYS,
      req.authUser.email
    );
    return res.status(200).json({ success: true, message: "Settings saved." });
  } catch {
    return res.status(500).json({ error: "Failed to save settings." });
  }
});
router10.post("/content", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  const limit = checkRateLimit(req, "admin_content_settings_write", 25, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({ error: `Rate limit exceeded. Wait ${limit.retryAfterSec}s.` });
  }
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    await persistSettings(
      req.body || {},
      CONTENT_SETTING_KEYS,
      req.authUser.email
    );
    return res.status(200).json({ success: true, message: "Page content published." });
  } catch {
    return res.status(500).json({ error: "Failed to save page content." });
  }
});
var settings_default = router10;

// server/routes/testimonials.ts
var import_express11 = require("express");
var router11 = (0, import_express11.Router)();
router11.get("/", async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({ testimonials: [] });
    }
    const user = await getAuthenticatedUser(req);
    const canViewDrafts = user && (user.role === "ADMIN" || user.role === "EDITOR");
    const testimonials = await TestimonialModel.find(
      canViewDrafts ? {} : { isPublished: true }
    ).sort({ order: 1, createdAt: -1 });
    return res.status(200).json({ testimonials });
  } catch {
    return res.status(500).json({ error: "Failed to load testimonials." });
  }
});
router11.post("/", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  const limit = checkRateLimit(req, "admin_testimonial_write", 25, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({ error: `Rate limit exceeded. Wait ${limit.retryAfterSec}s.` });
  }
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const parsed = testimonialSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid testimonial input."
      });
    }
    const d = parsed.data;
    const testimonial = await TestimonialModel.create({
      authorName: d.authorName,
      authorRole: d.authorRole,
      company: d.company,
      quote: d.quote,
      rating: d.rating,
      avatarUrl: d.avatarUrl || null,
      isPublished: d.isPublished,
      order: d.order
    });
    try {
      await AuditLogModel.create({
        action: "TESTIMONIAL_CREATED",
        entity: "Testimonial",
        entityId: String(testimonial._id),
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(201).json({ success: true, testimonial });
  } catch {
    return res.status(500).json({ error: "Failed to create testimonial." });
  }
});
router11.put("/:id", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  const limit = checkRateLimit(req, "admin_testimonial_write", 25, 6e4);
  if (!limit.allowed) {
    return res.status(429).json({ error: `Rate limit exceeded. Wait ${limit.retryAfterSec}s.` });
  }
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const parsed = testimonialSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid testimonial payload."
      });
    }
    const d = parsed.data;
    const updated = await TestimonialModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          authorName: d.authorName,
          authorRole: d.authorRole,
          company: d.company,
          quote: d.quote,
          rating: d.rating,
          avatarUrl: d.avatarUrl || null,
          isPublished: d.isPublished,
          order: d.order
        }
      },
      { returnDocument: "after" }
    );
    if (!updated) return res.status(404).json({ error: "Testimonial not found." });
    try {
      await AuditLogModel.create({
        action: "TESTIMONIAL_UPDATED",
        entity: "Testimonial",
        entityId: String(updated._id),
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true, testimonial: updated });
  } catch {
    return res.status(500).json({ error: "Failed to update testimonial." });
  }
});
router11.delete("/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const deleted = await TestimonialModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Testimonial not found." });
    try {
      await AuditLogModel.create({
        action: "TESTIMONIAL_DELETED",
        entity: "Testimonial",
        entityId: req.params.id,
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: "Failed to delete testimonial." });
  }
});
var testimonials_default = router11;

// server/routes/media.ts
var import_path2 = __toESM(require("path"));
var import_express12 = require("express");
var import_multer3 = __toESM(require("multer"));
var router12 = (0, import_express12.Router)();
var MAX_MEDIA_BYTES = 3 * 1024 * 1024;
var ALLOWED_EXT = /* @__PURE__ */ new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"]);
var EXT_TO_MIME = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif"
};
var upload3 = (0, import_multer3.default)({
  storage: import_multer3.default.memoryStorage(),
  limits: { fileSize: MAX_MEDIA_BYTES }
});
function matchesImageMagicBytes(buf, ext) {
  if (buf.length < 12) return false;
  if (ext === ".png") {
    return buf[0] === 137 && buf[1] === 80 && buf[2] === 78 && buf[3] === 71;
  }
  if (ext === ".jpg" || ext === ".jpeg") {
    return buf[0] === 255 && buf[1] === 216 && buf[2] === 255;
  }
  if (ext === ".gif") {
    const hdr = buf.subarray(0, 6).toString("ascii");
    return hdr === "GIF87a" || hdr === "GIF89a";
  }
  if (ext === ".webp") {
    return buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP";
  }
  if (ext === ".avif") {
    return buf.subarray(4, 8).toString("ascii") === "ftyp" && /^(avif|avis|mif1)/.test(buf.subarray(8, 12).toString("ascii"));
  }
  return false;
}
router12.get("/", requireRole(["ADMIN", "EDITOR"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const category = typeof req.query.category === "string" ? req.query.category.trim() : "";
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    const query = {};
    if (category && category !== "ALL") {
      query.category = category;
    }
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      query.$or = [{ title: regex }, { altText: regex }, { fileName: regex }];
    }
    const docs = await MediaAssetModel.find(query).select("-data").sort({ createdAt: -1 });
    const media = docs.map((d) => {
      const obj = d.toJSON();
      return {
        ...obj,
        url: `/api/media/${obj.id}/file`
      };
    });
    return res.status(200).json({ media });
  } catch {
    return res.status(500).json({ error: "Failed to load media library." });
  }
});
router12.post(
  "/",
  requireRole(["ADMIN", "EDITOR"]),
  upload3.single("file"),
  async (req, res) => {
    const limit = checkRateLimit(req, "admin_media_upload", 20, 6e4);
    if (!limit.allowed) {
      return res.status(429).json({ error: `Rate limit exceeded. Wait ${limit.retryAfterSec}s.` });
    }
    if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
    try {
      const file = req.file;
      if (!file || file.size === 0) {
        return res.status(400).json({ error: "Please select a valid image file to upload." });
      }
      if (file.size > MAX_MEDIA_BYTES) {
        return res.status(400).json({ error: "Image must be 3 MB or smaller." });
      }
      const ext = import_path2.default.extname(file.originalname || "").toLowerCase();
      if (!ALLOWED_EXT.has(ext) || !matchesImageMagicBytes(file.buffer, ext)) {
        return res.status(400).json({
          error: "Invalid image binary. Only verified PNG, JPG, WEBP, GIF, and AVIF images are accepted."
        });
      }
      const body = req.body || {};
      const parsed = mediaMetaSchema.safeParse({
        title: String(body.title || import_path2.default.basename(file.originalname, ext) || "Uploaded Image"),
        altText: String(body.altText || ""),
        category: String(body.category || "GENERAL")
      });
      if (!parsed.success) {
        return res.status(400).json({
          error: parsed.error.issues[0]?.message || "Invalid media metadata."
        });
      }
      const canonicalMime = EXT_TO_MIME[ext] || "image/png";
      const created = await MediaAssetModel.create({
        title: parsed.data.title,
        altText: parsed.data.altText || parsed.data.title,
        category: parsed.data.category,
        fileName: import_path2.default.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, "_"),
        mimeType: canonicalMime,
        fileSize: file.size,
        data: file.buffer,
        uploadedBy: req.authUser.email
      });
      try {
        await AuditLogModel.create({
          action: "MEDIA_UPLOADED",
          entity: "MediaAsset",
          entityId: String(created._id),
          performedBy: req.authUser.email,
          details: JSON.stringify({ fileName: created.fileName, size: created.fileSize })
        });
      } catch {
      }
      const obj = created.toJSON();
      delete obj.data;
      return res.status(201).json({
        success: true,
        media: {
          ...obj,
          url: `/api/media/${obj.id}/file`
        }
      });
    } catch (err) {
      console.error("Media upload error:", err);
      return res.status(500).json({ error: "Failed to upload image." });
    }
  }
);
router12.get("/:id/file", async (req, res) => {
  if (!isDbConnected()) return res.status(404).json({ error: "Media asset unavailable." });
  try {
    const asset = await MediaAssetModel.findById(req.params.id).select("mimeType fileName data");
    if (!asset || !asset.data) {
      return res.status(404).json({ error: "Image not found." });
    }
    res.setHeader("Content-Type", asset.mimeType || "image/png");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "public, max-age=86400");
    return res.status(200).send(asset.data);
  } catch {
    return res.status(404).json({ error: "Image not found." });
  }
});
router12.delete("/:id", requireRole(["ADMIN"]), async (req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: "Database unavailable." });
  try {
    const deleted = await MediaAssetModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Image asset not found." });
    try {
      await AuditLogModel.create({
        action: "MEDIA_DELETED",
        entity: "MediaAsset",
        entityId: req.params.id,
        performedBy: req.authUser.email
      });
    } catch {
    }
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: "Failed to delete media asset." });
  }
});
var media_default = router12;

// server/middleware/security.ts
var PASSWORD_KEYS = /* @__PURE__ */ new Set([
  "password",
  "confirmPassword",
  "currentPassword",
  "newPassword"
]);
var SCRIPT_TAG_RE = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi;
var JAVASCRIPT_URI_RE = /javascript\s*:/gi;
function sanitizeString(value) {
  return value.replace(SCRIPT_TAG_RE, "").replace(JAVASCRIPT_URI_RE, "");
}
function sanitizeValue(input, keyName = "", depth = 0) {
  if (depth > 12 || input === null || input === void 0) {
    return input;
  }
  if (typeof input === "string") {
    if (PASSWORD_KEYS.has(keyName)) {
      return input;
    }
    return sanitizeString(input);
  }
  if (Array.isArray(input)) {
    return input.map((item) => sanitizeValue(item, keyName, depth + 1));
  }
  if (typeof input === "object" && !(input instanceof Buffer)) {
    const src = input;
    const clean = {};
    for (const [k, v] of Object.entries(src)) {
      if (k.startsWith("$") || k.includes(".") || k === "__proto__" || k === "constructor") {
        continue;
      }
      clean[k] = sanitizeValue(v, k, depth + 1);
    }
    return clean;
  }
  return input;
}
function sanitizeObjectInPlace(target) {
  if (!target || typeof target !== "object" || Array.isArray(target)) return;
  const obj = target;
  for (const key of Object.keys(obj)) {
    if (key.startsWith("$") || key.includes(".") || key === "__proto__" || key === "constructor") {
      delete obj[key];
      continue;
    }
    obj[key] = sanitizeValue(obj[key], key, 1);
  }
}
function sanitizeRequestInput(req, _res, next) {
  if (req.body && typeof req.body === "object" && !(req.body instanceof Buffer)) {
    req.body = sanitizeValue(req.body);
  }
  sanitizeObjectInPlace(req.query);
  sanitizeObjectInPlace(req.params);
  next();
}
var MUTATING_METHODS = /* @__PURE__ */ new Set(["POST", "PUT", "PATCH", "DELETE"]);
function parseOriginHeader(raw) {
  if (!raw || typeof raw !== "string") return null;
  try {
    return new URL(raw).origin;
  } catch {
    return null;
  }
}
function verifyCsrfOrigin(allowlist) {
  return (req, res, next) => {
    if (process.env.NODE_ENV !== "production") {
      return next();
    }
    if (!MUTATING_METHODS.has(req.method.toUpperCase())) {
      return next();
    }
    const hasSessionCookie = Boolean(
      req.cookies?.[AUTH_COOKIE_NAME] || req.cookies?.[LEGACY_AUTH_COOKIE_NAME]
    );
    if (!hasSessionCookie) {
      return next();
    }
    const originHeader = req.get("origin");
    const refererHeader = req.get("referer");
    const requestOrigin = parseOriginHeader(originHeader) || parseOriginHeader(refererHeader);
    const rawHost = req.get("x-forwarded-host") || req.get("host");
    const hostHeader = typeof rawHost === "string" ? rawHost.split(",")[0].trim() : null;
    const rawProto = req.get("x-forwarded-proto") || req.protocol || "https";
    const protoHeader = typeof rawProto === "string" ? rawProto.split(",")[0].trim() : "https";
    const selfOrigin = hostHeader ? `${protoHeader}://${hostHeader}` : null;
    if (requestOrigin && (allowlist.has(requestOrigin) || selfOrigin && requestOrigin === selfOrigin)) {
      return next();
    }
    res.status(403).json({ error: "Forbidden: cross-origin CSRF validation failed." });
  };
}

// server/app.ts
var app = (0, import_express13.default)();
app.set("trust proxy", 1);
var configuredOrigins = (process.env.CORS_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean);
var productionAllowlist = /* @__PURE__ */ new Set([
  ...configuredOrigins,
  ...process.env.CLIENT_URL ? [process.env.CLIENT_URL.trim()] : [],
  ...process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL.trim()}`] : [],
  "https://adimire-website.vercel.app"
]);
app.use(
  (0, import_helmet.default)({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: false
  })
);
app.use(
  (0, import_cors.default)({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (process.env.NODE_ENV === "production") {
        if (productionAllowlist.has(origin)) {
          return callback(null, true);
        }
        return callback(new Error("CORS origin not allowed"), false);
      }
      if (configuredOrigins.length === 0 || configuredOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("CORS origin not allowed"), false);
    },
    credentials: true
  })
);
app.use((0, import_cookie_parser.default)());
app.use(import_express13.default.json({ limit: "2mb" }));
app.use(import_express13.default.urlencoded({ extended: true, limit: "2mb" }));
app.use("/api", sanitizeRequestInput);
app.use("/api", verifyCsrfOrigin(productionAllowlist));
app.use("/api", async (_req, _res, next) => {
  if (isMongoConfigured()) {
    await connectDB();
  }
  next();
});
app.use("/api", health_default);
app.use("/api/auth", auth_default);
app.use("/api", catalog_default);
app.use("/api/leads", leads_default);
app.use("/api/demos", demos_default);
app.use("/api/applications", applications_default);
app.use("/api/dashboard", dashboard_default);
app.use("/api/support", support_default);
app.use("/api/admin", admin_default);
app.use("/api/settings", settings_default);
app.use("/api/testimonials", testimonials_default);
app.use("/api/media", media_default);
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API endpoint not found." });
});
app.use(
  (err, _req, res, _next) => {
    const message = err instanceof Error ? err.message : "Internal server error.";
    const status = /limit|too large|unexpected/i.test(message) ? 400 : 500;
    console.error("Express error:", err);
    res.status(status).json({ error: message });
  }
);
var app_default = app;
if (module.exports && module.exports.default) { module.exports = module.exports.default; }
