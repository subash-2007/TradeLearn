import mongoose from 'mongoose';

const tradeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    stockSymbol: { type: String, required: true, uppercase: true },
    side: { type: String, enum: ['BUY', 'SELL'], required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true },
    executedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Trade = mongoose.model('Trade', tradeSchema);

export default Trade;

