import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


const AuthPage = () => {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form.name, form.email, form.password);
      }
      navigate('/dashboard', { replace: true });
    } catch (err) {
      console.error('Auth error detail:', err.response?.data || err.message);
      setError(err.response?.data?.message || 'Authentication failed. Please check your credentials or network connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-2xl shadow-emerald-500/10">
        <div className="mb-6 flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-500/10 text-sm font-semibold text-emerald-400">
            TL
          </span>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-slate-50">
              TradeLearn
            </h1>
            <p className="text-xs text-slate-400">
              Stock market learning & simulated trading platform
            </p>
          </div>
        </div>

        <div className="mb-4 inline-flex rounded-full bg-slate-900 p-1 text-xs">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`w-1/2 rounded-full px-3 py-1 font-medium ${mode === 'login'
              ? 'bg-slate-50 text-slate-950'
              : 'text-slate-300 hover:text-slate-50'
              }`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`w-1/2 rounded-full px-3 py-1 font-medium ${mode === 'register'
              ? 'bg-emerald-500 text-slate-950'
              : 'text-slate-300 hover:text-slate-50'
              }`}
          >
            Create account
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-3 text-sm">
          {mode === 'register' && (
            <label className="block text-xs font-medium text-slate-300">
              Full name
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 outline-none ring-emerald-500/40 focus:ring-2"
              />
            </label>
          )}
          <label className="block text-xs font-medium text-slate-300">
            Email
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 outline-none ring-emerald-500/40 focus:ring-2"
            />
          </label>
          <label className="block text-xs font-medium text-slate-300">
            Password
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 outline-none ring-emerald-500/40 focus:ring-2"
            />
          </label>

          {error && <p className="text-xs text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
          >
            {loading ? 'Working...' : mode === 'login' ? 'Sign in to TradeLearn' : 'Create account'}
          </button>
        </form>

        <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
          This is a practice-only environment. All balances, prices, and trades are simulated to
          help you learn safely without risking real capital.
        </p>
      </div>
    </div>
  );
};

export default AuthPage;

