import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import 'dotenv/config';
import 'express-async-errors';

import authRoutes from '../server/routes/auth.js';
import teachersRoutes from '../server/routes/teachers.js';
import newsRoutes from '../server/routes/news.js';
import eventsRoutes from '../server/routes/events.js';
import galleryRoutes from '../server/routes/gallery.js';
import programsRoutes from '../server/routes/programs.js';
import contentRoutes from '../server/routes/content.js';
import admissionsRoutes from '../server/routes/admissions.js';
import seedRoutes from '../server/routes/seed.js';
import heroSlidersRoutes from '../server/routes/heroSliders.js';

const app = express();

// ── ENV check (debug helper) ─────────────────────────────────────
console.log('[startup] NODE_ENV:', process.env.NODE_ENV);
console.log('[startup] JWT_SECRET set:', !!process.env.JWT_SECRET);
console.log('[startup] MONGODB_URI set:', !!process.env.MONGODB_URI);

if (!process.env.JWT_SECRET) {
  console.error('[FATAL] JWT_SECRET is not set!');
}

// ── DB ────────────────────────────────────────────────────────────
let isConnected = false;
const connectDB = async () => {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGODB_URI, { bufferCommands: false });
  isConnected = true;
};

// ── Middleware ────────────────────────────────────────────────────
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? process.env.FRONTEND_URL || '*'
    : 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));

app.use(async (req, res, next) => {
  try { await connectDB(); next(); }
  catch (err) { next(err); }
});

// ── Routes ────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/teachers', teachersRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/programs', programsRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/admissions', admissionsRoutes);
app.use('/api/seed', seedRoutes);
app.use('/api/hero-sliders', heroSlidersRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    jwtSet: !!process.env.JWT_SECRET,
    dbSet: !!process.env.MONGODB_URI,
    timestamp: new Date().toISOString(),
  });
});

// ── Error handler ─────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

export default app;
