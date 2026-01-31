import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinkBase =
  'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors';

const LayoutShell = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="flex h-screen max-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 flex-col border-r border-slate-800 bg-slate-950/60 px-4 py-6 md:flex">
          <Link to="/" className="mb-8 flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
              TL
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight">TradeLearn</p>
              <p className="text-xs text-slate-500">Learn. Practice. Level up.</p>
            </div>
          </Link>

          <nav className="flex-1 space-y-1 text-sm">
            <p className="mb-1 px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Learn
            </p>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `${navLinkBase} ${
                  isActive ? 'bg-slate-800 text-emerald-300' : 'text-slate-300 hover:bg-slate-900'
                }`
              }
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Overview
            </NavLink>
            <NavLink
              to="/learn"
              className={({ isActive }) =>
                `${navLinkBase} ${
                  isActive ? 'bg-slate-800 text-emerald-300' : 'text-slate-300 hover:bg-slate-900'
                }`
              }
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Learning modules
            </NavLink>

            <p className="mt-4 mb-1 px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Trade
            </p>
            <NavLink
              to="/trade"
              className={({ isActive }) =>
                `${navLinkBase} ${
                  isActive ? 'bg-slate-800 text-emerald-300' : 'text-slate-300 hover:bg-slate-900'
                }`
              }
            >
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              Simulated trading
            </NavLink>
            <NavLink
              to="/history"
              className={({ isActive }) =>
                `${navLinkBase} ${
                  isActive ? 'bg-slate-800 text-emerald-300' : 'text-slate-300 hover:bg-slate-900'
                }`
              }
            >
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              Trade history
            </NavLink>

            {user?.role === 'admin' && (
              <>
                <p className="mt-4 mb-1 px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Admin
                </p>
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    `${navLinkBase} ${
                      isActive
                        ? 'bg-slate-800 text-emerald-300'
                        : 'text-slate-300 hover:bg-slate-900'
                    }`
                  }
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                  Admin console
                </NavLink>
              </>
            )}
          </nav>

          <div className="mt-4 border-t border-slate-800 pt-4 text-xs text-slate-500">
            <p className="font-medium text-slate-300">
              {user?.name}{' '}
              <span className="ml-2 rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-slate-400">
                {user?.role}
              </span>
            </p>
            <p className="mt-1">Virtual balance</p>
            <p className="text-sm font-semibold text-emerald-300">
              ${user?.virtualBalance?.toLocaleString()}
            </p>
          </div>
        </aside>

        {/* Main area */}
        <div className="flex flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 py-3 backdrop-blur">
            <div className="flex items-center gap-2 md:hidden">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                TL
              </span>
              <span className="text-sm font-semibold tracking-tight">TradeLearn</span>
            </div>
            <div className="flex flex-1 items-center justify-end gap-3 text-xs">
              <span className="hidden rounded-full bg-slate-900 px-3 py-1 text-slate-400 md:inline-flex">
                Demo environment · Virtual money only
              </span>
              <button
                type="button"
                onClick={logout}
                className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-slate-200 shadow-sm ring-1 ring-slate-700/80 hover:bg-slate-800"
              >
                Log out
              </button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 px-4 py-4 md:px-8 md:py-6">
            <div className="mx-auto max-w-6xl">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default LayoutShell;

