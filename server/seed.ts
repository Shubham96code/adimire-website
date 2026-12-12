import 'dotenv/config';
import bcrypt from 'bcryptjs';
import {
  UserModel,
  ServiceModel,
  ProductModel,
  IndustryModel,
  ProjectModel,
  BlogPostModel,
  CareerOpeningModel,
  LeadModel,
  ProjectUpdateModel,
  SupportTicketModel,
  SiteSettingModel,
} from './models/index';
import {
  SEED_SERVICES,
  SEED_PRODUCTS,
  SEED_INDUSTRIES,
  SEED_PROJECTS,
  SEED_BLOGS,
  SEED_CAREERS,
  SEED_SETTINGS,
} from './data/seed-data';
import { connectDB } from './config/db';

function shouldSeedDemoAccounts(): boolean {
  return (
    process.env.NODE_ENV !== 'production' &&
    (process.env.NODE_ENV === 'test' || process.env.SEED_DEMO_ACCOUNTS === 'true')
  );
}

export async function seedCatalogData(): Promise<void> {
  const canonicalServiceSlugs = SEED_SERVICES.map((s) => s.slug);
  await ServiceModel.deleteMany({ slug: { $nin: canonicalServiceSlugs } });
  for (const s of SEED_SERVICES) {
    await ServiceModel.findOneAndUpdate(
      { slug: s.slug },
      { $set: s },
      { upsert: true, returnDocument: 'after' }
    );
  }

  for (const p of SEED_PRODUCTS) {
    await ProductModel.findOneAndUpdate(
      { slug: p.slug },
      { $set: p },
      { upsert: true, returnDocument: 'after' }
    );
  }

  for (const ind of SEED_INDUSTRIES) {
    await IndustryModel.findOneAndUpdate(
      { slug: ind.slug },
      { $set: ind },
      { upsert: true, returnDocument: 'after' }
    );
  }

  const canonicalProjectSlugs = SEED_PROJECTS.map((p) => p.slug);
  await ProjectModel.deleteMany({ slug: { $nin: canonicalProjectSlugs } });
  for (const pr of SEED_PROJECTS) {
    await ProjectModel.findOneAndUpdate(
      { slug: pr.slug },
      { $set: pr },
      { upsert: true, returnDocument: 'after' }
    );
  }

  for (const b of SEED_BLOGS) {
    const publishedAt = new Date(Date.now() - (b.daysAgo || 0) * 24 * 60 * 60 * 1000);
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
          publishedAt,
        },
      },
      { upsert: true, returnDocument: 'after' }
    );
  }

  const canonicalCareerSlugs = SEED_CAREERS.map((c) => c.slug);
  await CareerOpeningModel.deleteMany({ slug: { $nin: canonicalCareerSlugs } });
  for (const c of SEED_CAREERS) {
    await CareerOpeningModel.findOneAndUpdate(
      { slug: c.slug },
      { $set: c },
      { upsert: true, returnDocument: 'after' }
    );
  }

  for (const st of SEED_SETTINGS) {
    await SiteSettingModel.findOneAndUpdate(
      { key: st.key },
      { $set: st },
      { upsert: true, returnDocument: 'after' }
    );
  }
}

export async function bootstrapAdminFromEnv(): Promise<void> {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD?.trim();
  if (!adminEmail || !adminPassword || adminPassword.length < 12) {
    return;
  }

  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await UserModel.findOneAndUpdate(
    { email: adminEmail },
    {
      $setOnInsert: {
        email: adminEmail,
        passwordHash,
        name: 'Adimire Administrator',
        role: 'ADMIN',
        emailVerified: true,
        emailVerifiedAt: new Date(),
        isActive: true,
        jobTitle: 'Administrator',
        company: 'Adimire Ent',
      },
    },
    { upsert: true, returnDocument: 'after' }
  );
}

export async function seedDemoAccountsForTesting(): Promise<void> {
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
    bcrypt.hash(adminPassword, 12),
    bcrypt.hash(editorPassword, 12),
    bcrypt.hash(clientPassword, 12),
  ]);

  const adminUser = await UserModel.findOneAndUpdate(
    { email: 'admin@adimire.com' },
    {
      $setOnInsert: { passwordHash: adminHash },
      $set: {
        name: 'Adimire Master Admin',
        role: 'ADMIN',
        emailVerified: true,
        emailVerifiedAt: new Date(),
        isActive: true,
        jobTitle: 'Principal System Administrator',
        company: 'Adimire Ent',
      },
    },
    { upsert: true, returnDocument: 'after' }
  );

  await UserModel.findOneAndUpdate(
    { email: 'editor@adimire.com' },
    {
      $setOnInsert: { passwordHash: editorHash },
      $set: {
        name: 'Adimire Content Editor',
        role: 'EDITOR',
        emailVerified: true,
        emailVerifiedAt: new Date(),
        isActive: true,
        jobTitle: 'Editorial & Portfolio Manager',
        company: 'Adimire Ent',
      },
    },
    { upsert: true, returnDocument: 'after' }
  );

  const demoClient = await UserModel.findOneAndUpdate(
    { email: 'client@adimire.com' },
    {
      $setOnInsert: { passwordHash: clientHash },
      $set: {
        name: 'Demo Client Account',
        role: 'CLIENT',
        emailVerified: true,
        emailVerifiedAt: new Date(),
        isActive: true,
        company: 'Evaluation Workspace',
        jobTitle: 'Product Stakeholder',
        phone: '+91 9766188988',
      },
    },
    { upsert: true, returnDocument: 'after' }
  );

  const existingClientLead = await LeadModel.findOne({ userId: demoClient._id });
  if (!existingClientLead) {
    await LeadModel.create({
      userId: demoClient._id,
      fullName: 'Demo Client Account',
      email: 'client@adimire.com',
      phone: '+91 9766188988',
      company: 'Evaluation Workspace',
      service: 'Web Development',
      budget: 'Under $15,000',
      message:
        'Sample evaluation inquiry connected to the demo CLIENT dashboard so you can inspect how submitted inquiries appear for authenticated users.',
      source: 'seed_demo',
      status: 'IN_DISCUSSION',
      assignedTo: adminUser.name,
      notes: 'Sample evaluation record.',
      activities: [
        {
          action: 'Inquiry Logged',
          notes: 'Initial evaluation inquiry seeded for Client Dashboard demonstration.',
          performedBy: 'System Seed',
          createdAt: new Date(),
        },
      ],
    });
  }

  const existingUpdate = await ProjectUpdateModel.findOne({ userId: demoClient._id });
  if (!existingUpdate) {
    await ProjectUpdateModel.insertMany([
      {
        userId: demoClient._id,
        projectName: 'Adimire Sample Client Workspace',
        status: 'IN_PROGRESS',
        milestone: 'Phase 1 — Architecture & RBAC Verification',
        summary:
          'Demonstration project update entry showing how administrators publish milestone progress directly to a client account.',
        progress: 65,
        updatedBy: adminUser.name,
      },
      {
        userId: demoClient._id,
        projectName: 'Adimire Sample Client Workspace',
        status: 'DELIVERED',
        milestone: 'Discovery & Requirements Sign-off',
        summary: 'Initial technical discovery checklist completed for demonstration workspace.',
        progress: 100,
        updatedBy: adminUser.name,
      },
    ]);
  }

  const existingTicket = await SupportTicketModel.findOne({ userId: demoClient._id });
  if (!existingTicket) {
    await SupportTicketModel.create({
      userId: demoClient._id,
      subject: 'Sample Support Inquiry — Architecture Walkthrough & Access',
      category: 'TECHNICAL',
      priority: 'MEDIUM',
      status: 'IN_PROGRESS',
      description:
        'This sample support request demonstrates real-time communication between client accounts and the Adimire Ent engineering desk.',
      replies: [
        {
          authorId: String(adminUser._id),
          authorName: adminUser.name,
          authorRole: 'ADMIN',
          message:
            'Welcome to the Client Portal support desk. Submit follow-up questions here anytime to reach our Narhe, Pune engineering team.',
          createdAt: new Date(),
        },
      ],
    });
  }
}

export async function seedDatabase(): Promise<void> {
  await seedCatalogData();
  await bootstrapAdminFromEnv();
  if (shouldSeedDemoAccounts()) {
    await seedDemoAccountsForTesting();
  }
}

export async function seedDatabaseIfEmpty(): Promise<void> {
  const serviceCount = await ServiceModel.countDocuments();
  if (serviceCount === 0) {
    await seedCatalogData();
  }
  await bootstrapAdminFromEnv();
  if (shouldSeedDemoAccounts()) {
    await seedDemoAccountsForTesting();
  }
}

// Standalone CLI execution (`npx tsx server/seed.ts` / `npm run seed`)
const isCliEntry =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1] &&
  /seed\.(ts|js|mjs|cjs)$/.test(process.argv[1]);

if (isCliEntry) {
  (async () => {
    const connected = await connectDB();
    if (!connected) {
      console.error('MONGODB_URI is not configured. Set MONGODB_URI to seed MongoDB.');
      process.exit(1);
    }
    await seedDatabase();
    console.log('MongoDB seed completed successfully.');
    process.exit(0);
  })().catch((err) => {
    console.error('Seed error:', err);
    process.exit(1);
  });
}
