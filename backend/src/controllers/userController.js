import Trade from '../models/Trade.js';
import Course from '../models/Course.js';
import { getAllStocksWithPrices, getPriceForSymbol } from '../services/marketService.js';

const calculatePortfolioFromTrades = async (userId) => {
  const trades = await Trade.find({ user: userId }).sort({ executedAt: 1 });
  const positions = {};

  trades.forEach((t) => {
    const qty = t.side === 'BUY' ? t.quantity : -t.quantity;
    const pos = positions[t.stockSymbol] || { quantity: 0, costBasis: 0 };
    const newQty = pos.quantity + qty;
    // Simple moving average cost basis for buys
    if (t.side === 'BUY') {
      const totalCost = pos.costBasis * pos.quantity + t.price * t.quantity;
      pos.quantity = newQty;
      pos.costBasis = pos.quantity > 0 ? totalCost / pos.quantity : 0;
    } else {
      pos.quantity = newQty;
      if (pos.quantity === 0) pos.costBasis = 0;
    }
    positions[t.stockSymbol] = pos;
  });

  const result = [];
  let totalEquity = 0;

  // Attach live prices and P/L
  for (const [symbol, pos] of Object.entries(positions)) {
    if (pos.quantity === 0) continue;
    const price = await getPriceForSymbol(symbol);
    if (!price) continue;
    const marketValue = pos.quantity * price;
    const costValue = pos.quantity * pos.costBasis;
    const unrealizedPnl = marketValue - costValue;
    totalEquity += marketValue;
    result.push({
      symbol,
      quantity: pos.quantity,
      avgCost: pos.costBasis,
      marketPrice: price,
      marketValue,
      unrealizedPnl,
    });
  }

  return { positions: result, totalEquity };
};

export const getOverview = async (req, res, next) => {
  try {
    const { positions, totalEquity } = await calculatePortfolioFromTrades(req.user._id);
    const stocks = await getAllStocksWithPrices();
    const trades = await Trade.find({ user: req.user._id }).sort({ executedAt: -1 }).limit(10);

    res.json({
      user: {
        id: req.user._id,
        name: req.user.name,
        virtualBalance: req.user.virtualBalance,
      },
      portfolio: {
        positions,
        totalEquity,
      },
      watchlist: stocks,
      recentTrades: trades,
    });
  } catch (err) {
    next(err);
  }
};

export const placeTrade = async (req, res, next) => {
  try {
    const { symbol, side, quantity } = req.body;
    if (!symbol || !side || !quantity) {
      return res.status(400).json({ message: 'symbol, side and quantity are required' });
    }
    if (!['BUY', 'SELL'].includes(side)) {
      return res.status(400).json({ message: 'side must be BUY or SELL' });
    }
    const qty = Number(quantity);
    if (!Number.isFinite(qty) || qty <= 0) {
      return res.status(400).json({ message: 'quantity must be positive number' });
    }

    const price = await getPriceForSymbol(symbol);
    if (!price) {
      return res.status(400).json({ message: 'Unknown symbol' });
    }

    const notional = qty * price;

    // Basic balance & position checks
    if (side === 'BUY' && req.user.virtualBalance < notional) {
      return res.status(400).json({ message: 'Insufficient virtual balance' });
    }

    if (side === 'SELL') {
      const { positions } = await calculatePortfolioFromTrades(req.user._id);
      const pos = positions.find((p) => p.symbol === symbol.toUpperCase());
      if (!pos || pos.quantity < qty) {
        return res.status(400).json({ message: 'Not enough position to sell' });
      }
    }

    const trade = await Trade.create({
      user: req.user._id,
      stockSymbol: symbol.toUpperCase(),
      side,
      quantity: qty,
      price,
    });

    // Update user virtual balance
    if (side === 'BUY') {
      req.user.virtualBalance -= notional;
    } else {
      req.user.virtualBalance += notional;
    }
    await req.user.save();

    res.status(201).json(trade);
  } catch (err) {
    next(err);
  }
};

export const getPortfolio = async (req, res, next) => {
  try {
    const { positions, totalEquity } = await calculatePortfolioFromTrades(req.user._id);
    res.json({
      virtualBalance: req.user.virtualBalance,
      positions,
      totalEquity,
    });
  } catch (err) {
    next(err);
  }
};

export const getTradeHistory = async (req, res, next) => {
  try {
    const trades = await Trade.find({ user: req.user._id }).sort({ executedAt: -1 });
    res.json(trades);
  } catch (err) {
    next(err);
  }
};

export const getCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({});
    res.json(courses);
  } catch (err) {
    next(err);
  }
};

export const submitQuiz = async (req, res, next) => {
  try {
    const { courseId, answers } = req.body;
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    if (!Array.isArray(answers) || answers.length !== course.quiz.length) {
      return res.status(400).json({ message: 'Invalid quiz payload' });
    }

    let correct = 0;
    course.quiz.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) correct += 1;
    });

    const score = Math.round((correct / course.quiz.length) * 100);

    if (!req.user.completedCourses.includes(course._id) && score >= 60) {
      req.user.completedCourses.push(course._id);
      await req.user.save();
    }

    res.json({ score, correct, total: course.quiz.length });
  } catch (err) {
    next(err);
  }
};

