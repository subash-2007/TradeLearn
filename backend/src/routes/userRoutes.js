import express from 'express';
import { authRequired } from '../middleware/auth.js';
import {
  getOverview,
  placeTrade,
  getPortfolio,
  getTradeHistory,
  getCourses,
  submitQuiz,
} from '../controllers/userController.js';

const router = express.Router();

router.use(authRequired);

router.get('/overview', getOverview);
router.get('/portfolio', getPortfolio);
router.get('/trades', getTradeHistory);
router.post('/trade', placeTrade);

router.get('/courses', getCourses);
router.post('/quiz', submitQuiz);

export default router;

