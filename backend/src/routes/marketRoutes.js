import express from 'express';
import { listMarket, getMarketCandles } from '../controllers/marketController.js';

const router = express.Router();

router.get('/', listMarket);
router.get('/candles/:symbol', getMarketCandles);

export default router;

