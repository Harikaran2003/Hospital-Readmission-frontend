import React, { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';

const NavItem = ({ to, label, icon, active }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${active ? 'bg-primary-600 text-white' : 'text-gray-700 hover:bg-gray-100'} dark:${active ? 'bg-primary-600 text-white' : 'text-gray-100 hover:bg-white/10'}`}
  >
    <span aria-hidden>{icon}</span>
    <span>{label}</span>
  </Link>
);

const Layout = ({ children }) => {
  const { pathname } = useLocation();
  const { role } = useParams();
  const [dark, setDark] = useState(() => localStorage.getItem('hrps_dark') === '1');

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('hrps_dark', '1');
    } else {
      root.classList.remove('dark');
      localStorage.removeItem('hrps_dark');
    }
  }, [dark]);

  const base = `/dashboard/${role || 'doctor'}`;

  return (
    <div className={`min-h-screen ${dark ? 'dark' : ''}`}>
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-2 border-r border-gray-200 bg-white/90 px-3 py-4 backdrop-blur lg:flex dark:border-white/10 dark:bg-[#0f172a]/80">
          <div className="mb-3 flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary-600" aria-hidden />
              <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">HRP System</span>
            </div>
            <button className="btn-ghost dark:btn-dark px-2 py-1" onClick={() => setDark((v) => !v)} aria-label="Toggle dark mode">
              {dark ? '☾' : '☀'}
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            <NavItem to={`${base}`} label="Dashboard" active={pathname === base} icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>} />
            <NavItem to={`${base}?tab=risk`} label="Risk Assessment" active={pathname === base && new URLSearchParams(location.search).get('tab')==='risk'} icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h7v8l11-12h-8z"/></svg>} />
            <NavItem to={`${base}?tab=care`} label="Care Coordination" active={pathname === base && new URLSearchParams(location.search).get('tab')==='care'} icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7z"/></svg>} />
            <NavItem to={`/dashboard/admin`} label="Admin KPIs" active={pathname.startsWith('/dashboard/admin')} icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h18v4H3V3zm2 6h4v12H5V9zm6 0h4v12h-4V9zm6 0h4v12h-4V9z"/></svg>} />
          </nav>
          <div className="mt-auto rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 p-3 text-xs text-primary-800 dark:from-white/10 dark:to-white/5 dark:text-white/80">
            <p>Logged in as</p>
            <p className="font-medium capitalize">{role}</p>
          </div>
        </aside>
        <main className="flex-1">
          <div className="bg-hospital">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;


