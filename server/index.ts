import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import express from 'express';
import app from './app';
import { connectDB, isMongoConfigured } from './config/db';

const PORT = Number(process.env.PORT || 5000);

// Optionally serve built Vite SPA assets when running unified Node/Docker/Render/Railway deploy
const distDir = path.resolve(process.cwd(), 'dist');
const distIndexHtml = path.join(distDir, 'index.html');
if (fs.existsSync(distIndexHtml)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(distIndexHtml);
  });
}

async function startServer() {
  if (isMongoConfigured()) {
    const connected = await connectDB();
    if (connected) {
      console.log('[Adimire Express] Connected to MongoDB.');
    } else {
      console.warn('[Adimire Express] MONGODB_URI configured but connection failed; serving fallback catalog.');
    }
  } else {
    console.warn('[Adimire Express] MONGODB_URI not set; running in public fallback mode until configured.');
  }

  app.listen(PORT, () => {
    console.log(`[Adimire Express] Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Express server:', err);
  process.exit(1);
});
