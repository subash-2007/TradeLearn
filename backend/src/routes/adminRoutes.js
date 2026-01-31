import express from 'express';
import { authRequired, requireRole } from '../middleware/auth.js';
import {
  upsertCourse,
  deleteCourse,
  listUsers,
  setUserRole,
  toggleMarketOpen,
  setStockPrice,
  getAnalytics,
} from '../controllers/adminController.js';

const router = express.Router();

router.use(authRequired, requireRole('admin'));

router.get('/users', listUsers);
router.patch('/users/:id/role', setUserRole);

router.post('/courses', upsertCourse);
router.put('/courses/:id', upsertCourse);
router.delete('/courses/:id', deleteCourse);

router.post('/market/open', toggleMarketOpen);
router.post('/market/price/:symbol', setStockPrice);

router.get('/analytics', getAnalytics);

export default router;

