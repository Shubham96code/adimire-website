import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { connectDB, isMongoConfigured } from './config/db';
import healthRouter from './routes/health';
import authRouter from './routes/auth';
import catalogRouter from './routes/catalog';
import leadsRouter from './routes/leads';
import demosRouter from './routes/demos';
import applicationsRouter from './routes/applications';
import dashboardRouter from './routes/dashboard';
import supportRouter from './routes/support';
import adminRouter from './routes/admin';
import settingsRouter from './routes/settings';
import testimonialsRouter from './routes/testimonials';
import mediaRouter from './routes/media';
import { sanitizeRequestInput, verifyCsrfOrigin } from './middleware/security';

const app = express();
app.set('trust proxy', 1);

const configuredOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const productionAllowlist = new Set<string>([
  ...configuredOrigins,
  ...(process.env.CLIENT_URL ? [process.env.CLIENT_URL.trim()] : []),
  ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL.trim()}`] : []),
  'https://adimire-website.vercel.app',
]);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false,
  })
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (process.env.NODE_ENV === 'production') {
        if (productionAllowlist.has(origin)) {
          return callback(null, true);
        }
        return callback(new Error('CORS origin not allowed'), false);
      }
      if (configuredOrigins.length === 0 || configuredOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('CORS origin not allowed'), false);
    },
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use('/api', sanitizeRequestInput);
app.use('/api', verifyCsrfOrigin(productionAllowlist));

// Ensure MongoDB connection is initialized on serverless / cold-start requests
app.use('/api', async (_req, _res, next) => {
  if (isMongoConfigured()) {
    await connectDB();
  }
  next();
});

app.use('/api', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api', catalogRouter);
app.use('/api/leads', leadsRouter);
app.use('/api/demos', demosRouter);
app.use('/api/applications', applicationsRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/support', supportRouter);
app.use('/api/admin', adminRouter);
app.use('/api/settings', settingsRouter);
app.use('/api/testimonials', testimonialsRouter);
app.use('/api/media', mediaRouter);

// API 404 fallback (Express 5 compatible: avoid un-named '*' wildcard)
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// Centralized Express error handler (including multer limit/payload errors)
app.use(
  (
    err: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    const message = err instanceof Error ? err.message : 'Internal server error.';
    const status = /limit|too large|unexpected/i.test(message) ? 400 : 500;
    console.error('Express error:', err);
    res.status(status).json({ error: message });
  }
);

export default app;
