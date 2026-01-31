import User from '../models/User.js';
import Course from '../models/Course.js';
import Trade from '../models/Trade.js';
import Stock from '../models/Stock.js';
import { overrideStockPrice, setMarketOpenState } from '../services/marketService.js';

export const upsertCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = req.body;

    let course;
    if (id) {
      course = await Course.findByIdAndUpdate(id, data, { new: true });
    } else {
      course = await Course.create(data);
    }

    res.json(course);
  } catch (err) {
    next(err);
  }
};

export const deleteCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Course.findByIdAndDelete(id);
    res.json({ message: 'Course deleted' });
  } catch (err) {
    next(err);
  }
};

export const listUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (err) {
    next(err);
  }
};

export const setUserRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }
    const user = await User.findByIdAndUpdate(id, { role }, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    next(err);
  }
};

export const toggleMarketOpen = async (req, res, next) => {
  try {
    const { isOpen } = req.body;
    await setMarketOpenState(Boolean(isOpen));
    res.json({ isOpen: Boolean(isOpen) });
  } catch (err) {
    next(err);
  }
};

export const setStockPrice = async (req, res, next) => {
  try {
    const { symbol } = req.params;
    const { price } = req.body;
    const newPrice = Number(price);
    if (!Number.isFinite(newPrice) || newPrice <= 0) {
      return res.status(400).json({ message: 'Invalid price' });
    }

    const stock = await overrideStockPrice(symbol, newPrice);
    if (!stock) {
      return res.status(404).json({ message: 'Stock not found' });
    }
    res.json(stock);
  } catch (err) {
    next(err);
  }
};

export const getAnalytics = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTrades = await Trade.countDocuments();
    const totalCourses = await Course.countDocuments();
    const totalStocks = await Stock.countDocuments();

    const leaderboard = await User.aggregate([
      {
        $project: {
          name: 1,
          email: 1,
          role: 1,
          virtualBalance: 1,
        },
      },
      { $sort: { virtualBalance: -1 } },
      { $limit: 10 },
    ]);

    res.json({
      totals: { totalUsers, totalTrades, totalCourses, totalStocks },
      leaderboard,
    });
  } catch (err) {
    next(err);
  }
};

