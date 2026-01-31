import Stock from '../models/Stock.js';
import Candle from '../models/Candle.js';

// Initial mock market data for the requested instruments
const INITIAL_STOCKS = [
  { symbol: 'AUDCAD', name: 'AUD/CAD', category: 'forex', basePrice: 0.90 },
  { symbol: 'EURUSD', name: 'EUR/USD', category: 'forex', basePrice: 1.10 },
  { symbol: 'GBPUSD', name: 'GBP/USD', category: 'forex', basePrice: 1.28 },
  { symbol: 'USDCAD', name: 'USD/CAD', category: 'forex', basePrice: 1.35 },
  { symbol: 'XAUUSD', name: 'Gold (XAU/USD)', category: 'commodity', basePrice: 2300 },
  { symbol: 'BTCUSD', name: 'Bitcoin (BTC/USD)', category: 'crypto', basePrice: 65000 },
  { symbol: 'ETHUSD', name: 'Ethereum (ETH/USD)', category: 'crypto', basePrice: 3200 },
  { symbol: 'SPX500', name: 'S&P 500 Index', category: 'index', basePrice: 5200 },
  { symbol: 'NAS100', name: 'NASDAQ 100 Index', category: 'index', basePrice: 18500 },
  { symbol: 'US30', name: 'Dow Jones 30', category: 'index', basePrice: 41000 },
];

// Small in-memory cache of latest prices for fast reads
const inMemoryPrices = new Map();

export const seedInitialStocksIfNeeded = async () => {
  const count = await Stock.countDocuments();
  if (count > 0) return;

  const docs = INITIAL_STOCKS.map((s) => ({
    ...s,
    currentPrice: s.basePrice,
  }));

  await Stock.insertMany(docs);
  docs.forEach((s) => {
    inMemoryPrices.set(s.symbol, s.basePrice);
  });
  await seedHistoricalCandles(docs);
};

export const seedHistoricalCandlesIfNeeded = async () => {
  const count = await Candle.countDocuments();
  if (count > 500) return; // Already have enough history (e.g., 50 per stock)

  const stocks = await Stock.find({});
  if (stocks.length === 0) return;

  await seedHistoricalCandles(stocks);
};

export const seedHistoricalCandles = async (stocks) => {
  const now = new Date();
  const candles = [];
  stocks.forEach((s) => {
    // Generate 100 minutes of history
    let lastPrice = s.basePrice;
    for (let i = 100; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60000);
      const candleTime = new Date(time.getFullYear(), time.getMonth(), time.getDate(), time.getHours(), time.getMinutes());

      const open = lastPrice;
      const drift = 1 + (Math.random() - 0.5) * 0.005;
      const close = lastPrice * drift;
      const high = Math.max(open, close) * (1 + Math.random() * 0.002);
      const low = Math.min(open, close) * (1 - Math.random() * 0.002);

      candles.push({
        symbol: s.symbol,
        timestamp: candleTime,
        open,
        high,
        low,
        close,
        interval: '1m',
      });
      lastPrice = close;
    }
  });

  await Candle.insertMany(candles, { ordered: false }).catch(() => { }); // Catch unique index errors
};

export const loadPricesIntoMemory = async () => {
  const stocks = await Stock.find({});
  stocks.forEach((s) => {
    inMemoryPrices.set(s.symbol, s.currentPrice);
  });
};

// Simple random walk simulator
export const tickPrices = async () => {
  const stocks = await Stock.find({ isMarketOpen: true });
  const updates = [];
  const now = new Date();
  const candleTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes());

  for (const s of stocks) {
    const lastPrice = inMemoryPrices.get(s.symbol) ?? s.currentPrice;
    const drift = 1 + (Math.random() - 0.5) * 0.002; // Reduced drift for smoother simulation
    const newPrice = Math.max(0.0001, lastPrice * drift);
    inMemoryPrices.set(s.symbol, newPrice);

    updates.push({
      updateOne: {
        filter: { _id: s._id },
        update: { $set: { currentPrice: newPrice } },
      },
    });

    // Update or create minute candle
    await Candle.findOneAndUpdate(
      { symbol: s.symbol, timestamp: candleTime, interval: '1m' },
      {
        $setOnInsert: { open: lastPrice },
        $set: { close: newPrice },
        $max: { high: Math.max(lastPrice, newPrice) },
        $min: { low: Math.min(lastPrice, newPrice) },
      },
      { upsert: true }
    );
  }

  if (updates.length) {
    await Stock.bulkWrite(updates);
  }
};

export const getAllStocksWithPrices = async () => {
  const stocks = await Stock.find({});
  return stocks.map((s) => ({
    symbol: s.symbol,
    name: s.name,
    category: s.category,
    isMarketOpen: s.isMarketOpen,
    price: inMemoryPrices.get(s.symbol) ?? s.currentPrice,
  }));
};

export const getPriceForSymbol = async (symbol) => {
  const upper = symbol.toUpperCase();
  const cached = inMemoryPrices.get(upper);
  if (cached) return cached;

  const stock = await Stock.findOne({ symbol: upper });
  if (!stock) return null;
  inMemoryPrices.set(upper, stock.currentPrice);
  return stock.currentPrice;
};

export const setMarketOpenState = async (isOpen) => {
  await Stock.updateMany({}, { $set: { isMarketOpen: isOpen } });
};

export const overrideStockPrice = async (symbol, price) => {
  const upper = symbol.toUpperCase();
  const stock = await Stock.findOneAndUpdate(
    { symbol: upper },
    { $set: { currentPrice: price } },
    { new: true }
  );
  if (stock) {
    inMemoryPrices.set(upper, stock.currentPrice);
  }
  return stock;
};

export const getCandles = async (symbol, limit = 100) => {
  return await Candle.find({ symbol: symbol.toUpperCase() })
    .sort({ timestamp: 1 })
    .limit(limit);
};

