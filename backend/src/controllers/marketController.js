import { getAllStocksWithPrices, getCandles } from '../services/marketService.js';

export const listMarket = async (req, res, next) => {
  try {
    const data = await getAllStocksWithPrices();
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getMarketCandles = async (req, res, next) => {
  try {
    const { symbol } = req.params;
    const candles = await getCandles(symbol);
    res.json(candles);
  } catch (err) {
    next(err);
  }
};

