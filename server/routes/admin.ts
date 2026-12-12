import { Router } from 'express';
import {
  UserModel,
  LeadModel,
  DemoRequestModel,
  ServiceModel,
  ProjectModel,
  BlogPostModel,
  CareerOpeningModel,
  JobApplicationModel,
  SupportTicketModel,
  ClientDocumentModel,
  ProjectUpdateModel,
  TestimonialModel,
  MediaAssetModel,
  AuditLogModel,
} from '../models/index';
import { isDbConnected } from '../config/db';
import { requireRole, type AuthedRequest } from '../middleware/auth';
import {
  userRoleUpdateSchema,
  projectUpdateSchema,
  projectUpdatePatchSchema,
} from '../lib/validation';

const router = Router();

router.get('/overview', requireRole(['ADMIN', 'EDITOR']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const isAdmin = req.authUser!.role === 'ADMIN';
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
      recentLogs,
    ] = await Promise.all([
      isAdmin ? UserModel.countDocuments() : Promise.resolve(0),
      isAdmin ? LeadModel.countDocuments() : Promise.resolve(0),
      isAdmin ? LeadModel.countDocuments({ status: 'NEW' }) : Promise.resolve(0),
      isAdmin ? DemoRequestModel.countDocuments() : Promise.resolve(0),
      ServiceModel.countDocuments(),
      ProjectModel.countDocuments(),
      BlogPostModel.countDocuments(),
      isAdmin ? CareerOpeningModel.countDocuments({ isActive: true }) : Promise.resolve(0),
      isAdmin ? JobApplicationModel.countDocuments() : Promise.resolve(0),
      isAdmin
        ? SupportTicketModel.countDocuments({
            status: { $in: ['OPEN', 'IN_PROGRESS', 'WAITING_CLIENT'] },
          })
        : Promise.resolve(0),
      isAdmin ? ClientDocumentModel.countDocuments() : Promise.resolve(0),
      TestimonialModel.countDocuments(),
      MediaAssetModel.countDocuments(),
      isAdmin ? LeadModel.find().sort({ createdAt: -1 }).limit(5) : Promise.resolve([]),
      isAdmin ? AuditLogModel.find().sort({ createdAt: -1 }).limit(8) : Promise.resolve([]),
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
        mediaCount,
      },
      recentLeads,
      recentLogs,
    });
  } catch {
    return res.status(500).json({ error: 'Failed to load admin overview.' });
  }
});

router.get('/users', requireRole(['ADMIN']), async (_req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const [docs, leadAgg, updateAgg] = await Promise.all([
      UserModel.find()
        .select('email name role company phone jobTitle emailVerified isActive createdAt')
        .sort({ createdAt: -1 }),
      LeadModel.aggregate([
        { $match: { userId: { $ne: null } } },
        { $group: { _id: '$userId', count: { $sum: 1 } } },
      ]),
      ProjectUpdateModel.aggregate([{ $group: { _id: '$userId', count: { $sum: 1 } } }]),
    ]);

    const leadCounts = new Map<string, number>();
    leadAgg.forEach((r) => leadCounts.set(String(r._id), Number(r.count)));
    const updateCounts = new Map<string, number>();
    updateAgg.forEach((r) => updateCounts.set(String(r._id), Number(r.count)));

    const users = docs.map((u) => {
      const obj = u.toJSON();
      return {
        ...obj,
        _count: {
          inquiries: leadCounts.get(obj.id) || 0,
          projectUpdates: updateCounts.get(obj.id) || 0,
        },
      };
    });

    return res.status(200).json({ users });
  } catch {
    return res.status(500).json({ error: 'Failed to load user directory.' });
  }
});

router.patch('/users/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const currentAdmin = req.authUser!;
    const parsed = userRoleUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid user update.',
      });
    }

    if (req.params.id === currentAdmin.id) {
      if (parsed.data.role !== undefined && parsed.data.role !== currentAdmin.role) {
        return res.status(400).json({
          error: 'Administrators cannot modify their own role.',
        });
      }
      if (parsed.data.isActive === false) {
        return res.status(400).json({
          error: 'Administrators cannot deactivate their own active account.',
        });
      }
    }

    const updated = await UserModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...(parsed.data.role !== undefined && { role: parsed.data.role }),
          ...(parsed.data.isActive !== undefined && { isActive: parsed.data.isActive }),
        },
      },
      { returnDocument: 'after', select: 'email name role isActive' }
    );

    if (!updated) return res.status(404).json({ error: 'User not found.' });

    try {
      await AuditLogModel.create({
        action: 'USER_PERMISSIONS_UPDATED',
        entity: 'User',
        entityId: String(updated._id),
        performedBy: currentAdmin.email,
        details: JSON.stringify({
          targetEmail: updated.email,
          role: updated.role,
          isActive: updated.isActive,
        }),
      });
    } catch {
      // ignore
    }

    return res.status(200).json({ success: true, user: updated });
  } catch {
    return res.status(500).json({ error: 'Unable to update user.' });
  }
});

router.delete('/users/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  const currentAdmin = req.authUser!;
  if (req.params.id === currentAdmin.id) {
    return res.status(400).json({ error: 'Administrators cannot delete their own account.' });
  }

  try {
    await UserModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: 'USER_DELETED',
        entity: 'User',
        entityId: req.params.id,
        performedBy: currentAdmin.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: 'Failed to delete user.' });
  }
});

router.get('/project-updates', requireRole(['ADMIN']), async (_req, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const docs = await ProjectUpdateModel.find()
      .populate('userId', 'name email company')
      .sort({ createdAt: -1 });

    const updates = docs.map((u) => {
      const obj = u.toJSON();
      const userObj = obj.userId && typeof obj.userId === 'object' ? obj.userId : null;
      return {
        ...obj,
        userId: userObj ? userObj.id : obj.userId,
        user: userObj,
      };
    });

    return res.status(200).json({ updates });
  } catch {
    return res.status(500).json({ error: 'Failed to load project updates.' });
  }
});

router.post('/project-updates', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const parsed = projectUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid project update data.',
      });
    }

    const d = parsed.data;
    const progress = d.status === 'DELIVERED' ? 100 : d.progress;
    const update = await ProjectUpdateModel.create({
      userId: d.userId,
      projectName: d.projectName,
      status: d.status,
      milestone: d.milestone,
      summary: d.summary,
      progress,
      updatedBy: req.authUser!.name,
    });

    try {
      await AuditLogModel.create({
        action: 'PROJECT_UPDATE_PUBLISHED',
        entity: 'ProjectUpdate',
        entityId: String(update._id),
        performedBy: req.authUser!.email,
        details: JSON.stringify({
          projectName: update.projectName,
          status: update.status,
          progress: update.progress,
        }),
      });
    } catch {
      // ignore
    }

    return res.status(201).json({ success: true, update });
  } catch {
    return res.status(500).json({ error: 'Failed to publish project update.' });
  }
});

router.patch('/project-updates/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const parsed = projectUpdatePatchSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid project update payload.',
      });
    }

    const d = parsed.data;
    const resolvedProgress =
      d.status === 'DELIVERED' && d.progress === undefined ? 100 : d.progress;

    const doc = await ProjectUpdateModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...(d.projectName !== undefined && { projectName: d.projectName }),
          ...(d.status !== undefined && { status: d.status }),
          ...(d.milestone !== undefined && { milestone: d.milestone }),
          ...(d.summary !== undefined && { summary: d.summary }),
          ...(resolvedProgress !== undefined && { progress: resolvedProgress }),
          updatedBy: req.authUser!.name,
        },
      },
      { returnDocument: 'after' }
    ).populate('userId', 'name email company');

    if (!doc) return res.status(404).json({ error: 'Milestone not found.' });
    const obj = doc.toJSON();
    const userObj = obj.userId && typeof obj.userId === 'object' ? obj.userId : null;
    return res.status(200).json({
      success: true,
      update: { ...obj, userId: userObj ? userObj.id : obj.userId, user: userObj },
    });
  } catch {
    return res.status(500).json({ error: 'Failed to update milestone.' });
  }
});

router.delete('/project-updates/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    await ProjectUpdateModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: 'PROJECT_UPDATE_DELETED',
        entity: 'ProjectUpdate',
        entityId: req.params.id,
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true, message: 'Milestone removed.' });
  } catch {
    return res.status(500).json({ error: 'Failed to delete milestone.' });
  }
});

export default router;
