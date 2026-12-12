#!/usr/bin/env node
/**
 * Migrates all ADIMIRE ENT Prisma SQLite collections into MongoDB via Mongoose.
 * Usage: MONGODB_URI="mongodb+srv://..." node scripts/migrate-sqlite-to-mongodb.mjs
 */
import { PrismaClient } from '@prisma/client';
import mongoose from 'mongoose';

const prisma = new PrismaClient();

async function run() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    console.error('Error: Set MONGODB_URI environment variable before running this migration.');
    process.exit(1);
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  const db = mongoose.connection.db;

  const parseArr = (raw) => {
    try {
      const parsed = JSON.parse(raw || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const [
    users,
    leads,
    projectUpdates,
    documents,
    supportTickets,
    careers,
    applications,
    blogs,
    demos,
    auditLogs,
  ] = await Promise.all([
    prisma.user.findMany(),
    prisma.lead.findMany(),
    prisma.projectUpdate.findMany(),
    prisma.clientDocument.findMany(),
    prisma.supportTicket.findMany({ include: { replies: true } }),
    prisma.careerOpening.findMany(),
    prisma.jobApplication.findMany(),
    prisma.blogPost.findMany(),
    prisma.demoRequest.findMany(),
    prisma.auditLog.findMany(),
  ]);

  const upsertAll = async (collectionName, docs) => {
    if (!docs.length) return 0;
    const col = db.collection(collectionName);
    for (const doc of docs) {
      await col.updateOne({ prismaId: doc.prismaId }, { $set: doc }, { upsert: true });
    }
    return docs.length;
  };

  await upsertAll(
    'adimireusers',
    users.map(({ id, ...rest }) => ({ prismaId: id, ...rest }))
  );
  await upsertAll(
    'adimireleads',
    leads.map(({ id, userId, ...rest }) => ({ prismaId: id, userPrismaId: userId, ...rest }))
  );
  await upsertAll(
    'adimireprojectupdates',
    projectUpdates.map(({ id, userId, ...rest }) => ({
      prismaId: id,
      userPrismaId: userId,
      ...rest,
    }))
  );
  await upsertAll(
    'adimireclientdocuments',
    documents.map(({ id, userId, ...rest }) => ({
      prismaId: id,
      userPrismaId: userId,
      ...rest,
    }))
  );
  await upsertAll(
    'adimiresupporttickets',
    supportTickets.map(({ id, userId, replies, ...rest }) => ({
      prismaId: id,
      userPrismaId: userId,
      replies: replies.map(({ id: replyId, ticketId: _t, ...r }) => ({ prismaId: replyId, ...r })),
      ...rest,
    }))
  );
  await upsertAll(
    'adimirecareeropenings',
    careers.map(({ id, requirements, responsibilities, perks, ...rest }) => ({
      prismaId: id,
      requirements: parseArr(requirements),
      responsibilities: parseArr(responsibilities),
      perks: parseArr(perks),
      ...rest,
    }))
  );
  await upsertAll(
    'adimirejobapplications',
    applications.map(({ id, careerId, ...rest }) => ({
      prismaId: id,
      careerPrismaId: careerId,
      ...rest,
    }))
  );
  await upsertAll(
    'adimireblogposts',
    blogs.map(({ id, tags, ...rest }) => ({ prismaId: id, tags: parseArr(tags), ...rest }))
  );
  await upsertAll(
    'adimiredemorequests',
    demos.map(({ id, ...rest }) => ({ prismaId: id, ...rest }))
  );
  await upsertAll(
    'adimireauditlogs',
    auditLogs.map(({ id, ...rest }) => ({ prismaId: id, ...rest }))
  );

  console.log('Migration to MongoDB complete:', {
    users: users.length,
    leads: leads.length,
    projectUpdates: projectUpdates.length,
    documents: documents.length,
    supportTickets: supportTickets.length,
    careers: careers.length,
    applications: applications.length,
    blogs: blogs.length,
    demos: demos.length,
    auditLogs: auditLogs.length,
  });

  await mongoose.disconnect();
  await prisma.$disconnect();
}

run().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
