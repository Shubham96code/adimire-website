import { Router } from 'express';
import {
  ServiceModel,
  ProductModel,
  IndustryModel,
  ProjectModel,
  BlogPostModel,
  CareerOpeningModel,
  JobApplicationModel,
  TestimonialModel,
  AuditLogModel,
} from '../models/index';
import { isDbConnected } from '../config/db';
import { getAuthenticatedUser, requireRole, type AuthedRequest } from '../middleware/auth';
import { blogPostSchema, careerSchema, portfolioSchema } from '../lib/validation';
import {
  SEED_SERVICES,
  SEED_PRODUCTS,
  SEED_INDUSTRIES,
  SEED_PROJECTS,
  SEED_BLOGS,
  SEED_CAREERS,
} from '../data/seed-data';

const router = Router();

function toArrayOrPreserve(val: unknown): unknown {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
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
    publishedAt: new Date(Date.now() - (b.daysAgo || 0) * 86400_000).toISOString(),
  }));
}

// Homepage bundle matching original Next.js HomePage query
router.get('/public/home', async (_req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        projects: SEED_PROJECTS.slice(0, 3).map((p, idx) => ({ id: `seed-proj-${idx}`, ...p })),
        articles: getFallbackBlogs().slice(0, 2),
        products: SEED_PRODUCTS.slice(0, 4).map((p, idx) => ({ id: `seed-prod-${idx}`, ...p })),
        testimonials: [],
      });
    }

    const [projects, articles, products, testimonials] = await Promise.all([
      ProjectModel.find()
        .select('slug title projectType status industry category description techStack screenshots order')
        .sort({ order: 1 })
        .limit(3),
      BlogPostModel.find({ isPublished: true })
        .select('slug title excerpt category readTime publishedAt')
        .sort({ publishedAt: -1 })
        .limit(2),
      ProductModel.find()
        .select('slug name tagline category status priority')
        .sort({ priority: 1 })
        .limit(4),
      TestimonialModel.find({ isPublished: true })
        .select('authorName authorRole company quote rating avatarUrl order')
        .sort({ order: 1, createdAt: -1 })
        .limit(6),
    ]);

    return res.status(200).json({ projects, articles, products, testimonials });
  } catch {
    return res.status(500).json({ error: 'Failed to load homepage data.' });
  }
});

// ---------------- SERVICES ----------------
router.get('/services', async (_req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        services: SEED_SERVICES.map((s, idx) => ({ id: `seed-srv-${idx}`, ...s })),
      });
    }
    const services = await ServiceModel.find().sort({ order: 1 });
    return res.status(200).json({ services });
  } catch {
    return res.status(500).json({ error: 'Failed to fetch services.' });
  }
});

router.get('/services/slug/:slug', async (req, res) => {
  try {
    const slug = req.params.slug;
    const service = isDbConnected()
      ? await ServiceModel.findOne({ slug })
      : SEED_SERVICES.find((s) => s.slug === slug) || null;
    if (!service) {
      return res.status(404).json({ error: 'Service not found.' });
    }
    return res.status(200).json({ service });
  } catch {
    return res.status(500).json({ error: 'Failed to fetch service details.' });
  }
});

router.post('/services', requireRole(['ADMIN', 'EDITOR']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const body = req.body || {};
    if (!body.slug || !body.title || !body.shortDesc || !body.fullDesc) {
      return res.status(400).json({ error: 'Slug, title, and descriptions are required.' });
    }
    const service = await ServiceModel.create({
      slug: String(body.slug).trim().toLowerCase(),
      title: String(body.title).trim(),
      tagline: body.tagline ? String(body.tagline).trim() : null,
      category: String(body.category || 'Core Engineering').trim(),
      shortDesc: String(body.shortDesc).trim(),
      fullDesc: String(body.fullDesc).trim(),
      icon: String(body.icon || 'Sparkles').trim(),
      layoutVariant: String(body.layoutVariant || 'standard'),
      features: toArrayOrPreserve(body.features),
      deliverables: toArrayOrPreserve(body.deliverables),
      pricingGuide: body.pricingGuide || null,
      isFeatured: Boolean(body.isFeatured),
      order: Number(body.order) || 0,
    });
    try {
      await AuditLogModel.create({
        action: 'SERVICE_CREATED',
        entity: 'Service',
        entityId: String(service._id),
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(201).json({ success: true, service });
  } catch (err) {
    console.error('Create service error:', err);
    return res.status(500).json({ error: 'Failed to create service.' });
  }
});

router.put('/services/:id', requireRole(['ADMIN', 'EDITOR']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const body = req.body || {};
    const updated = await ServiceModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...(body.title !== undefined && { title: body.title }),
          ...(body.slug !== undefined && { slug: body.slug }),
          ...(body.tagline !== undefined && { tagline: body.tagline }),
          ...(body.category !== undefined && { category: body.category }),
          ...(body.shortDesc !== undefined && { shortDesc: body.shortDesc }),
          ...(body.fullDesc !== undefined && { fullDesc: body.fullDesc }),
          ...(body.icon !== undefined && { icon: body.icon }),
          ...(body.features !== undefined && { features: toArrayOrPreserve(body.features) }),
          ...(body.deliverables !== undefined && { deliverables: toArrayOrPreserve(body.deliverables) }),
          ...(body.pricingGuide !== undefined && { pricingGuide: body.pricingGuide }),
          isFeatured: Boolean(body.isFeatured),
          order: Number(body.order) || 0,
        },
      },
      { returnDocument: 'after' }
    );
    if (!updated) return res.status(404).json({ error: 'Service not found.' });
    try {
      await AuditLogModel.create({
        action: 'SERVICE_UPDATED',
        entity: 'Service',
        entityId: String(updated._id),
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true, service: updated });
  } catch {
    return res.status(500).json({ error: 'Failed to update service.' });
  }
});

router.delete('/services/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const deleted = await ServiceModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Service not found.' });
    try {
      await AuditLogModel.create({
        action: 'SERVICE_DELETED',
        entity: 'Service',
        entityId: req.params.id,
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true, message: 'Service deleted.' });
  } catch {
    return res.status(500).json({ error: 'Failed to delete service.' });
  }
});

// ---------------- PRODUCTS ----------------
router.get('/products', async (_req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        products: SEED_PRODUCTS.map((p, idx) => ({ id: `seed-prod-${idx}`, ...p })),
      });
    }
    const products = await ProductModel.find().sort({ priority: 1 });
    return res.status(200).json({ products });
  } catch {
    return res.status(500).json({ error: 'Failed to fetch products.' });
  }
});

router.get('/products/slug/:slug', async (req, res) => {
  try {
    const slug = req.params.slug;
    if (!isDbConnected()) {
      const idx = SEED_PRODUCTS.findIndex((p) => p.slug === slug);
      if (idx === -1) return res.status(404).json({ error: 'Product not found.' });
      return res.status(200).json({
        product: { id: `seed-prod-${idx}`, ...SEED_PRODUCTS[idx] },
        otherProducts: SEED_PRODUCTS.filter((p) => p.slug !== slug)
          .slice(0, 3)
          .map((p, i) => ({ id: `seed-other-${i}`, ...p })),
      });
    }

    const product = await ProductModel.findOne({ slug });
    if (!product) return res.status(404).json({ error: 'Product not found.' });
    const otherProducts = await ProductModel.find({ slug: { $ne: slug } })
      .sort({ priority: 1 })
      .limit(3);
    return res.status(200).json({ product, otherProducts });
  } catch {
    return res.status(500).json({ error: 'Failed to load product details.' });
  }
});

router.post('/products', requireRole(['ADMIN', 'EDITOR']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const body = req.body || {};
    const product = await ProductModel.create({
      slug: String(body.slug).trim().toLowerCase(),
      name: String(body.name).trim(),
      tagline: String(body.tagline).trim(),
      category: String(body.category || 'Prototype').trim(),
      overview: String(body.overview).trim(),
      features: toArrayOrPreserve(body.features),
      techStack: toArrayOrPreserve(body.techStack),
      metrics: toArrayOrPreserve(body.metrics),
      status: String(body.status || 'PROTOTYPE'),
      priority: Number(body.priority) || 1,
      isFeatured: Boolean(body.isFeatured),
      demoUrl: body.demoUrl || null,
    });
    try {
      await AuditLogModel.create({
        action: 'PRODUCT_CREATED',
        entity: 'Product',
        entityId: String(product._id),
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(201).json({ success: true, product });
  } catch {
    return res.status(500).json({ error: 'Failed to create product.' });
  }
});

router.put('/products/:id', requireRole(['ADMIN', 'EDITOR']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const body = req.body || {};
    const updated = await ProductModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...(body.name !== undefined && { name: body.name }),
          ...(body.slug !== undefined && { slug: body.slug }),
          ...(body.tagline !== undefined && { tagline: body.tagline }),
          ...(body.category !== undefined && { category: body.category }),
          ...(body.overview !== undefined && { overview: body.overview }),
          ...(body.status !== undefined && { status: body.status }),
          priority: Number(body.priority) || 1,
          isFeatured: Boolean(body.isFeatured),
          ...(body.demoUrl !== undefined && { demoUrl: body.demoUrl }),
        },
      },
      { returnDocument: 'after' }
    );
    if (!updated) return res.status(404).json({ error: 'Product not found.' });
    try {
      await AuditLogModel.create({
        action: 'PRODUCT_UPDATED',
        entity: 'Product',
        entityId: String(updated._id),
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true, product: updated });
  } catch {
    return res.status(500).json({ error: 'Failed to update product.' });
  }
});

router.delete('/products/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    await ProductModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: 'Product deleted.' });
  } catch {
    return res.status(500).json({ error: 'Failed to delete product.' });
  }
});

// ---------------- INDUSTRIES ----------------
router.get('/industries', async (_req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        industries: SEED_INDUSTRIES.map((ind, idx) => ({ id: `seed-ind-${idx}`, ...ind })),
      });
    }
    const industries = await IndustryModel.find().sort({ order: 1 });
    return res.status(200).json({ industries });
  } catch {
    return res.status(500).json({ error: 'Failed to load industries.' });
  }
});

router.get('/industries/slug/:slug', async (req, res) => {
  try {
    const slug = req.params.slug;
    if (!isDbConnected()) {
      const idx = SEED_INDUSTRIES.findIndex((i) => i.slug === slug);
      if (idx === -1) return res.status(404).json({ error: 'Industry not found.' });
      return res.status(200).json({
        industry: { id: `seed-ind-${idx}`, ...SEED_INDUSTRIES[idx] },
        otherIndustries: SEED_INDUSTRIES.filter((i) => i.slug !== slug)
          .slice(0, 3)
          .map((i, k) => ({ id: `seed-oind-${k}`, ...i })),
      });
    }
    const industry = await IndustryModel.findOne({ slug });
    if (!industry) return res.status(404).json({ error: 'Industry not found.' });
    const otherIndustries = await IndustryModel.find({ slug: { $ne: slug } })
      .sort({ order: 1 })
      .limit(3);
    return res.status(200).json({ industry, otherIndustries });
  } catch {
    return res.status(500).json({ error: 'Failed to load industry details.' });
  }
});

// ---------------- PORTFOLIO ----------------
router.get('/portfolio', async (req, res) => {
  try {
    const slugsParam = typeof req.query.slugs === 'string' ? req.query.slugs : '';
    const slugList = slugsParam
      ? slugsParam
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : null;

    if (!isDbConnected()) {
      const filtered = slugList
        ? SEED_PROJECTS.filter((p) => slugList.includes(p.slug))
        : SEED_PROJECTS;
      return res.status(200).json({
        projects: filtered.map((p, idx) => ({ id: `seed-proj-${idx}`, ...p })),
      });
    }

    const query = slugList ? { slug: { $in: slugList } } : {};
    const projects = await ProjectModel.find(query).sort({ order: 1 });
    return res.status(200).json({ projects });
  } catch {
    return res.status(500).json({ error: 'Failed to load portfolio projects.' });
  }
});

router.get('/portfolio/slug/:slug', async (req, res) => {
  try {
    const slug = req.params.slug;
    if (!isDbConnected()) {
      const idx = SEED_PROJECTS.findIndex((p) => p.slug === slug);
      if (idx === -1) return res.status(404).json({ error: 'Project not found.' });
      return res.status(200).json({
        project: { id: `seed-proj-${idx}`, ...SEED_PROJECTS[idx] },
        otherProjects: SEED_PROJECTS.filter((p) => p.slug !== slug)
          .slice(0, 3)
          .map((p, k) => ({ id: `seed-oproj-${k}`, ...p })),
      });
    }
    const project = await ProjectModel.findOne({ slug });
    if (!project) return res.status(404).json({ error: 'Project not found.' });
    const otherProjects = await ProjectModel.find({ slug: { $ne: slug } })
      .sort({ order: 1 })
      .limit(3);
    return res.status(200).json({ project, otherProjects });
  } catch {
    return res.status(500).json({ error: 'Failed to load project details.' });
  }
});

router.post('/portfolio', requireRole(['ADMIN', 'EDITOR']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const parsed = portfolioSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid portfolio project payload.',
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
      order: data.order,
    });
    try {
      await AuditLogModel.create({
        action: 'PORTFOLIO_CREATED',
        entity: 'Project',
        entityId: String(project._id),
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(201).json({ success: true, project });
  } catch (err) {
    console.error('Portfolio create error:', err);
    return res.status(500).json({ error: 'Failed to create portfolio project.' });
  }
});

router.put('/portfolio/:id', requireRole(['ADMIN', 'EDITOR']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const parsed = portfolioSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid portfolio update data.',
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
          order: data.order,
        },
      },
      { returnDocument: 'after' }
    );
    if (!project) return res.status(404).json({ error: 'Project not found.' });
    try {
      await AuditLogModel.create({
        action: 'PORTFOLIO_UPDATED',
        entity: 'Project',
        entityId: String(project._id),
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true, project });
  } catch {
    return res.status(500).json({ error: 'Failed to update portfolio project.' });
  }
});

router.delete('/portfolio/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    await ProjectModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: 'PORTFOLIO_DELETED',
        entity: 'Project',
        entityId: req.params.id,
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: 'Failed to delete portfolio project.' });
  }
});

// ---------------- BLOGS / INSIGHTS ----------------
router.get('/blogs', async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({ posts: getFallbackBlogs() });
    }
    const user = await getAuthenticatedUser(req);
    const canViewDrafts = user && (user.role === 'ADMIN' || user.role === 'EDITOR');
    const posts = await BlogPostModel.find(canViewDrafts ? {} : { isPublished: true }).sort({
      publishedAt: -1,
    });
    return res.status(200).json({ posts });
  } catch {
    return res.status(500).json({ error: 'Failed to load blog posts.' });
  }
});

router.get('/blogs/slug/:slug', async (req, res) => {
  try {
    const slug = req.params.slug;
    if (!isDbConnected()) {
      const all = getFallbackBlogs();
      const post = all.find((p) => p.slug === slug);
      if (!post) return res.status(404).json({ error: 'Article not found.' });
      return res.status(200).json({
        post,
        otherPosts: all.filter((p) => p.slug !== slug).slice(0, 3),
      });
    }
    const post = await BlogPostModel.findOne({ slug });
    if (!post || !post.isPublished) {
      return res.status(404).json({ error: 'Article not found.' });
    }
    const otherPosts = await BlogPostModel.find({
      isPublished: true,
      slug: { $ne: post.slug },
    })
      .sort({ publishedAt: -1 })
      .limit(3);
    return res.status(200).json({ post, otherPosts });
  } catch {
    return res.status(500).json({ error: 'Failed to load article.' });
  }
});

router.post('/blogs', requireRole(['ADMIN', 'EDITOR']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const parsed = blogPostSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid article input.',
      });
    }
    const d = parsed.data;
    const post = await BlogPostModel.create({
      slug: d.slug,
      title: d.title,
      excerpt: d.excerpt,
      content: d.content,
      coverImage: d.coverImage || '/images/cloud-technology.webp',
      author: d.author,
      readTime: d.readTime,
      category: d.category,
      tags: d.tags,
      isPublished: d.isPublished,
      publishedAt: new Date(),
    });
    try {
      await AuditLogModel.create({
        action: 'ARTICLE_CREATED',
        entity: 'BlogPost',
        entityId: String(post._id),
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(201).json({ success: true, post });
  } catch {
    return res.status(500).json({ error: 'Failed to create article.' });
  }
});

router.put('/blogs/:id', requireRole(['ADMIN', 'EDITOR']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const parsed = blogPostSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid article input.',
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
          coverImage: d.coverImage || '/images/cloud-technology.webp',
          author: d.author,
          readTime: d.readTime,
          category: d.category,
          tags: d.tags,
          isPublished: d.isPublished,
        },
      },
      { returnDocument: 'after' }
    );
    if (!post) return res.status(404).json({ error: 'Article not found.' });
    try {
      await AuditLogModel.create({
        action: 'ARTICLE_UPDATED',
        entity: 'BlogPost',
        entityId: String(post._id),
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true, post });
  } catch {
    return res.status(500).json({ error: 'Failed to update article.' });
  }
});

router.delete('/blogs/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    await BlogPostModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: 'ARTICLE_DELETED',
        entity: 'BlogPost',
        entityId: req.params.id,
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: 'Failed to delete article.' });
  }
});

// ---------------- CAREERS ----------------
router.get('/careers', async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        careers: SEED_CAREERS.map((c, idx) => ({ id: `seed-career-${idx}`, ...c })),
      });
    }
    const user = await getAuthenticatedUser(req);
    const isAdmin = user && user.role === 'ADMIN';
    const docs = await CareerOpeningModel.find(isAdmin ? {} : { isActive: true }).sort({
      createdAt: -1,
    });

    if (!isAdmin) {
      return res.status(200).json({ careers: docs });
    }

    const appCounts = await JobApplicationModel.aggregate([
      { $group: { _id: '$careerId', count: { $sum: 1 } } },
    ]);
    const countMap = new Map<string, number>();
    for (const row of appCounts) {
      countMap.set(String(row._id), Number(row.count));
    }

    const careers = docs.map((c) => {
      const obj = c.toJSON();
      return {
        ...obj,
        _count: { applications: countMap.get(String(c._id)) || 0 },
      };
    });

    return res.status(200).json({ careers });
  } catch {
    return res.status(500).json({ error: 'Failed to load career openings.' });
  }
});

router.get('/careers/slug/:slug', async (req, res) => {
  try {
    const slug = req.params.slug;
    if (!isDbConnected()) {
      const idx = SEED_CAREERS.findIndex((c) => c.slug === slug);
      if (idx === -1) return res.status(404).json({ error: 'Role not found.' });
      return res.status(200).json({
        career: { id: `seed-career-${idx}`, ...SEED_CAREERS[idx] },
      });
    }
    const career = await CareerOpeningModel.findOne({ slug });
    if (!career || !career.isActive) {
      return res.status(404).json({ error: 'Role not found.' });
    }
    return res.status(200).json({ career });
  } catch {
    return res.status(500).json({ error: 'Failed to load role details.' });
  }
});

router.post('/careers', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const parsed = careerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid career payload.',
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
      isActive: d.isActive,
    });
    try {
      await AuditLogModel.create({
        action: 'CAREER_CREATED',
        entity: 'CareerOpening',
        entityId: String(career._id),
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(201).json({ success: true, career });
  } catch {
    return res.status(500).json({ error: 'Failed to create career opening.' });
  }
});

router.put('/careers/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    const parsed = careerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid career payload.',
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
          isActive: d.isActive,
        },
      },
      { returnDocument: 'after' }
    );
    if (!career) return res.status(404).json({ error: 'Career opening not found.' });
    try {
      await AuditLogModel.create({
        action: 'CAREER_UPDATED',
        entity: 'CareerOpening',
        entityId: String(career._id),
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true, career });
  } catch {
    return res.status(500).json({ error: 'Failed to update career opening.' });
  }
});

router.delete('/careers/:id', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
  if (!isDbConnected()) return res.status(503).json({ error: 'Database unavailable.' });
  try {
    await CareerOpeningModel.findByIdAndDelete(req.params.id);
    try {
      await AuditLogModel.create({
        action: 'CAREER_DELETED',
        entity: 'CareerOpening',
        entityId: req.params.id,
        performedBy: req.authUser!.email,
      });
    } catch {
      // ignore
    }
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: 'Failed to delete career opening.' });
  }
});

export default router;
