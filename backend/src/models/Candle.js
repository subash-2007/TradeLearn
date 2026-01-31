import mongoose from 'mongoose';

const candleSchema = new mongoose.Schema({
    symbol: { type: String, required: true, index: true },
    open: { type: Number, required: true },
    high: { type: Number, required: true },
    low: { type: Number, required: true },
    close: { type: Number, required: true },
    timestamp: { type: Date, required: true, index: true }, // Start of the interval
    interval: { type: String, default: '1m' }, // e.g., '1m', '5m', '1h'
});

// Ensure uniqueness per symbol, timestamp, and interval
candleSchema.index({ symbol: 1, timestamp: 1, interval: 1 }, { unique: true });

const Candle = mongoose.model('Candle', candleSchema);

export default Candle;
