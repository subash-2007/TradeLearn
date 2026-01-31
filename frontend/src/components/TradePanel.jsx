import { useEffect, useState } from 'react';
import api from '../api/client';
import MarketChart from './MarketChart';

const TradePanel = () => {
  const [symbols, setSymbols] = useState([]);
  const [selected, setSelected] = useState('');
  const [side, setSide] = useState('BUY');
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        console.log('TradePanel: Fetching market symbols...');
        const res = await api.get('/market');
        console.log('TradePanel: Market symbols received:', res.data);
        setSymbols(res.data);
        if (res.data.length) setSelected(res.data[0].symbol);
      } catch (err) {
        console.error('TradePanel: Failed to load market symbols', err);
        setError('Failed to load market data. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const current = symbols.find((s) => s.symbol === selected);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setSubmitting(true);
    setMessage('');
    try {
      await api.post('/user/trade', {
        symbol: selected,
        side,
        quantity: Number(quantity),
      });
      setMessage('Trade placed in your simulated account.');
    } catch (e) {
      setMessage(e.response?.data?.message || 'Failed to place trade');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-400">Loading market deals...</div>;
  if (error) return <div className="p-8 text-center text-rose-400">{error}</div>;

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Simulated trading
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Practice placing market orders on a safe virtual balance. No real money, ever.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <form
          onSubmit={onSubmit}
          className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4"
        >
          <div className="grid gap-3 md:grid-cols-3">
            <label className="text-xs font-medium text-slate-300">
              Symbol
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-50 shadow-sm outline-none ring-emerald-500/40 focus:ring-2"
              >
                {symbols.map((s) => (
                  <option key={s.symbol} value={s.symbol}>
                    {s.symbol} · {s.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-medium text-slate-300">
              Side
              <div className="mt-1 inline-flex rounded-full bg-slate-900 p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setSide('BUY')}
                  className={`w-20 rounded-full px-3 py-1 font-medium ${side === 'BUY'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-slate-50'
                    }`}
                >
                  Buy
                </button>
                <button
                  type="button"
                  onClick={() => setSide('SELL')}
                  className={`w-20 rounded-full px-3 py-1 font-medium ${side === 'SELL'
                    ? 'bg-rose-500 text-slate-950'
                    : 'text-slate-300 hover:text-slate-50'
                    }`}
                >
                  Sell
                </button>
              </div>
            </label>
            <label className="text-xs font-medium text-slate-300">
              Quantity
              <input
                type="number"
                min={1}
                step={1}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-50 shadow-sm outline-none ring-emerald-500/40 focus:ring-2"
              />
            </label>
          </div>

          {current && (
            <div className="space-y-4">
              {/* <MarketChart symbol={selected} /> */}
              <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-slate-400">
                      {current.symbol}
                    </p>
                    <p className="text-xs text-slate-300">{current.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-slate-50">
                      {current.price.toFixed(4).replace(/\.?0+$/, '')}
                    </p>
                    <p className="mt-0.5 text-[10px] text-emerald-400">
                      {current.isMarketOpen ? 'Market open' : 'Market closed'}
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Estimated notional: {quantity && current
                    ? `$${(Number(quantity) * current.price).toLocaleString(undefined, {
                      maximumFractionDigits: 2,
                    })}`
                    : '–'}
                </p>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || !selected}
            className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
          >
            {submitting ? 'Placing simulated trade...' : 'Place simulated market order'}
          </button>
          {message && <p className="text-xs text-emerald-400">{message}</p>}
        </form>

        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-xs">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            How this simulator works
          </p>
          <ul className="space-y-2 text-slate-400">
            <li>· All trades use virtual money only – there is no real capital at risk.</li>
            <li>· Prices are generated by a random-walk model around realistic base levels.</li>
            <li>· Profit/loss is tracked using live simulated prices and your trade history.</li>
            <li>· Use this space to test ideas and build confidence before trading for real.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TradePanel;

