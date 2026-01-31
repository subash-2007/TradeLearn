import { useEffect, useState } from 'react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import api from '../api/client';

const DashboardOverview = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const run = async () => {
      try {
        const res = await api.get('/user/overview');
        setData(res.data);
      } catch (e) {
        setError(e.response?.data?.message || 'Failed to load overview');
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <p className="text-sm text-slate-400">Loading your TradeLearn dashboard...</p>
      </div>
    );
  }

  if (error) {
    return <p className="text-sm text-rose-400">{error}</p>;
  }

  const portfolio = data?.portfolio ?? { positions: [], totalEquity: 0 };
  const watchlist = data?.watchlist ?? [];

  const chartData = portfolio.positions.map((p, idx) => ({
    label: p.symbol,
    value: p.marketValue,
    idx,
  }));

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
            Welcome back to TradeLearn
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Practice trading with live-simulated prices and track your virtual performance.
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-right">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400">
            Total equity
          </p>
          <p className="mt-1 text-xl font-semibold text-emerald-300">
            ${(portfolio.totalEquity || 0).toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </p>
          <p className="mt-1 text-[11px] text-emerald-500/70">
            Cash: ${data?.user?.virtualBalance?.toLocaleString()}
          </p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="col-span-2 rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-100">Portfolio allocation</h2>
            <p className="text-[11px] text-slate-500">
              Simulated prices · Not investment advice
            </p>
          </div>
          <div className="mt-3 h-52">
            {chartData.length === 0 ? (
              <div className="flex h-full items-center justify-center text-xs text-slate-500">
                No positions yet. Place your first simulated trade to see performance here.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="equity" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="label" stroke="#64748b" tickLine={false} />
                  <YAxis
                    stroke="#64748b"
                    tickLine={false}
                    tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    cursor={{ stroke: '#334155', strokeWidth: 1 }}
                    contentStyle={{
                      backgroundColor: '#020617',
                      borderRadius: '0.75rem',
                      border: '1px solid #1e293b',
                      fontSize: '0.75rem',
                    }}
                    formatter={(value, name, props) => [
                      `$${Number(value).toLocaleString(undefined, {
                        maximumFractionDigits: 2,
                      })}`,
                      'Market value',
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#22c55e"
                    fill="url(#equity)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
          <h2 className="text-sm font-semibold text-slate-100">Market snapshot</h2>
          <p className="mt-1 text-[11px] text-slate-500">
            Key symbols from your practice universe.
          </p>
          <div className="mt-3 space-y-2 text-xs">
            {watchlist.slice(0, 6).map((s) => (
              <div
                key={s.symbol}
                className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-900/80 px-3 py-2"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-slate-400">
                    {s.symbol}
                  </p>
                  <p className="text-xs text-slate-300">{s.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-50">
                    {s.price.toFixed(4).replace(/\.?0+$/, '')}
                  </p>
                  <p className="mt-0.5 text-[10px] text-emerald-400">
                    {s.isMarketOpen ? 'Market open' : 'Market closed'}
                  </p>
                </div>
              </div>
            ))}
            {watchlist.length === 0 && (
              <p className="text-xs text-slate-500">No market data available yet.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardOverview;

