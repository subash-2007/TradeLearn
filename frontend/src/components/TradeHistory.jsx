import { useEffect, useState } from 'react';
import api from '../api/client';

const TradeHistory = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        const res = await api.get('/user/trades');
        setRows(res.data);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Trade history
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Review your past simulated orders and learn from every decision.
        </p>
      </header>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
        <div className="max-h-[60vh] overflow-y-auto">
          <table className="min-w-full text-left text-xs">
            <thead className="sticky top-0 bg-slate-900/90 text-[11px] uppercase tracking-[0.18em] text-slate-500">
              <tr>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Side</th>
                <th className="px-4 py-3">Symbol</th>
                <th className="px-4 py-3 text-right">Quantity</th>
                <th className="px-4 py-3 text-right">Price</th>
                <th className="px-4 py-3 text-right">Notional</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-6 text-center text-xs text-slate-500"
                  >
                    Loading trades...
                  </td>
                </tr>
              )}
              {!loading && rows.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-6 text-center text-xs text-slate-500"
                  >
                    No trades yet. Place a simulated order to start building your history.
                  </td>
                </tr>
              )}
              {!loading &&
                rows.map((t) => (
                  <tr
                    key={t._id}
                    className="border-t border-slate-800/80 odd:bg-slate-950/40"
                  >
                    <td className="px-4 py-2 text-slate-400">
                      {new Date(t.executedAt).toLocaleString()}
                    </td>
                    <td
                      className={`px-4 py-2 font-semibold ${
                        t.side === 'BUY' ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {t.side}
                    </td>
                    <td className="px-4 py-2 text-slate-200">{t.stockSymbol}</td>
                    <td className="px-4 py-2 text-right text-slate-200">
                      {t.quantity.toLocaleString()}
                    </td>
                    <td className="px-4 py-2 text-right text-slate-200">
                      {t.price.toFixed(4).replace(/\.?0+$/, '')}
                    </td>
                    <td className="px-4 py-2 text-right text-slate-200">
                      $
                      {(t.price * t.quantity).toLocaleString(undefined, {
                        maximumFractionDigits: 2,
                      })}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TradeHistory;

