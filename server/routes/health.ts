import { Router } from 'express';
import {
  connectDB,
  isMongoConfigured,
  isDbConnected,
  getLastDbError,
} from '../config/db';
import { UserModel } from '../models/index';
import { isJwtConfigured } from '../middleware/auth';

const router = Router();

router.get('/health', async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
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
    service: 'adimire-ent-mern',
    stack: 'MERN (MongoDB + Express + React/Vite + Node.js)',
    environment: process.env.NODE_ENV || 'development',
    database: {
      active: connected ? 'mongodb-mongoose' : 'unconfigured-fallback',
      connected,
      users,
    },
    mongodb: {
      configured,
      connected,
      ...(getLastDbError() ? { error: getLastDbError() } : {}),
    },
    security: {
      jwtConfigured: isJwtConfigured(),
      corsRestricted: process.env.NODE_ENV === 'production',
    },
    timestamp: new Date().toISOString(),
  });
});

export default router;
