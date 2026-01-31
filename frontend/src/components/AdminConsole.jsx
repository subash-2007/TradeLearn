import { useEffect, useState } from 'react';
import api from '../api/client';

const AdminConsole = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [priceForm, setPriceForm] = useState({ symbol: 'EURUSD', price: '' });
  const [marketOpen, setMarketOpen] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const run = async () => {
      try {
        const res = await api.get('/admin/analytics');
        setAnalytics(res.data);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const onToggleMarket = async () => {
    const next = !marketOpen;
    await api.post('/admin/market/open', { isOpen: next });
    setMarketOpen(next);
    setMessage(`Market is now ${next ? 'open' : 'closed'} in the simulator.`);
  };

  const onSetPrice = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/admin/market/price/${priceForm.symbol}`, {
        price: Number(priceForm.price),
      });
      setMessage(`Updated ${priceForm.symbol} price.`);
      setPriceForm((prev) => ({ ...prev, price: '' }));
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update price');
    }
  };

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Admin console
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Monitor learner activity, leaderboard, and control the simulated market environment.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-xs">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Platform metrics
          </p>
          {loading ? (
            <p className="mt-3 text-slate-500">Loading analytics...</p>
          ) : (
            <dl className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <dt className="text-slate-400">Users</dt>
                <dd className="text-lg font-semibold text-slate-50">
                  {analytics?.totals?.totalUsers ?? 0}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Trades</dt>
                <dd className="text-lg font-semibold text-slate-50">
                  {analytics?.totals?.totalTrades ?? 0}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Courses</dt>
                <dd className="text-lg font-semibold text-slate-50">
                  {analytics?.totals?.totalCourses ?? 0}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Instruments</dt>
                <dd className="text-lg font-semibold text-slate-50">
                  {analytics?.totals?.totalStocks ?? 0}
                </dd>
              </div>
            </dl>
          )}
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-xs">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Market controls
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Use these controls to pause the practice market during workshops or adjust key prices
            for teaching scenarios.
          </p>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-slate-300">
              Market status:{' '}
              <span
                className={`font-semibold ${
                  marketOpen ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {marketOpen ? 'Open' : 'Closed'}
              </span>
            </span>
            <button
              type="button"
              onClick={onToggleMarket}
              className="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-semibold text-slate-200 ring-1 ring-slate-700 hover:bg-slate-800"
            >
              {marketOpen ? 'Close market' : 'Open market'}
            </button>
          </div>

          <form onSubmit={onSetPrice} className="mt-4 space-y-2">
            <label className="block text-xs font-medium text-slate-300">
              Override price
              <div className="mt-1 grid grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)_auto] gap-2">
                <select
                  value={priceForm.symbol}
                  onChange={(e) =>
                    setPriceForm((prev) => ({ ...prev, symbol: e.target.value }))
                  }
                  className="rounded-xl border border-slate-700 bg-slate-950/60 px-2 py-1.5 text-xs text-slate-50 outline-none ring-emerald-500/40 focus:ring-2"
                >
                  <option>AUDCAD</option>
                  <option>EURUSD</option>
                  <option>GBPUSD</option>
                  <option>USDCAD</option>
                  <option>XAUUSD</option>
                  <option>BTCUSD</option>
                  <option>ETHUSD</option>
                  <option>SPX500</option>
                  <option>NAS100</option>
                  <option>US30</option>
                </select>
                <input
                  type="number"
                  step="0.0001"
                  value={priceForm.price}
                  onChange={(e) =>
                    setPriceForm((prev) => ({ ...prev, price: e.target.value }))
                  }
                  placeholder="New price"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-2 py-1.5 text-xs text-slate-50 outline-none ring-emerald-500/40 focus:ring-2"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-500 px-3 py-1.5 text-[11px] font-semibold text-slate-950 hover:bg-emerald-400"
                >
                  Apply
                </button>
              </div>
            </label>
          </form>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-xs">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Leaderboard
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Top learners by virtual balance. Use this to celebrate progress and spark healthy
            competition.
          </p>
          <div className="mt-3 space-y-1">
            {analytics?.leaderboard?.map((u, idx) => (
              <div
                key={u._id || u.email}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2"
              >
                <div>
                  <p className="text-[11px] font-semibold text-slate-200">
                    #{idx + 1} · {u.name}
                  </p>
                  <p className="text-[10px] text-slate-500">{u.email}</p>
                </div>
                <p className="text-sm font-semibold text-emerald-300">
                  ${u.virtualBalance?.toLocaleString()}
                </p>
              </div>
            ))}
            {!analytics?.leaderboard?.length && !loading && (
              <p className="text-xs text-slate-500">
                No leaderboard data yet. Learners need to place trades first.
              </p>
            )}
          </div>
        </div>
      </section>

      {message && <p className="text-xs text-emerald-400">{message}</p>}
    </div>
  );
};

export default AdminConsole;

