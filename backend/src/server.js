import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import marketRoutes from './routes/marketRoutes.js';

import {
  seedInitialStocksIfNeeded,
  loadPricesIntoMemory,
  tickPrices,
  seedHistoricalCandlesIfNeeded
} from './services/marketService.js';

import { seedDefaultCourses } from './seed/seedCourses.js';

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tradelearn';

/* =========================
   ✅ CORS CONFIG (FIXED)
========================= */

const allowedOrigins = [
  'http://localhost:5173',
  'https://tradelearn-1.onrender.com'
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

/* =========================
   BASIC MIDDLEWARE
========================= */

app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

/* =========================
   HEALTH CHECK
========================= */

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'TradeLearn API',
  });
});

/* =========================
   API ROUTES
========================= */

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/market', marketRoutes);

/* =========================
   GLOBAL ERROR HANDLER
========================= */
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Global error handler:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal server error',
  });
});

/* =========================
   DB CONNECT + SERVER START
========================= */

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');

    await seedInitialStocksIfNeeded();
    await seedHistoricalCandlesIfNeeded();
    await loadPricesIntoMemory();
    await seedDefaultCourses();

    // Market price simulation
    setInterval(() => {
      tickPrices().catch((err) =>
        console.error('tickPrices error:', err)
      );
    }, 5000);

    app.listen(PORT, () => {
      console.log(`🚀 TradeLearn API running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
