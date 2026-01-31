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
import { seedInitialStocksIfNeeded, loadPricesIntoMemory, tickPrices, seedHistoricalCandlesIfNeeded } from './services/marketService.js';
import { seedDefaultCourses } from './seed/seedCourses.js';

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tradelearn';
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// Basic middleware
console.log(`Setting up CORS for origin: ${CLIENT_URL}`);
app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

// Simple health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'TradeLearn API' });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/market', marketRoutes);

// Global error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Global error handler:', err);
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || 'Internal server error',
  });
});

// Mongo connection and server start
mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');
    await seedInitialStocksIfNeeded();
    await seedHistoricalCandlesIfNeeded();
    await loadPricesIntoMemory();
    await seedDefaultCourses();

    // Start simple market price simulator
    setInterval(() => {
      tickPrices().catch((err) => console.error('tickPrices error', err));
    }, 5000);

    app.listen(PORT, () => {
      console.log(`TradeLearn API running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

