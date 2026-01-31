import mongoose from 'mongoose';

const stockSchema = new mongoose.Schema(
  {
    symbol: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
    },
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ['forex', 'crypto', 'index', 'commodity', 'stock'],
      default: 'forex',
    },
    basePrice: { type: Number, required: true },
    currentPrice: { type: Number, required: true },
    isMarketOpen: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Stock = mongoose.model('Stock', stockSchema);

export default Stock;

