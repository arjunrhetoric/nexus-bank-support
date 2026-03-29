import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Support from './pages/Support';
import { Cards, Alerts, Settings } from './pages/Placeholders';
import { Bell, Search, User } from 'lucide-react';

const pages = {
  dashboard: Dashboard,
  support: Support,
  cards: Cards,
  alerts: Alerts,
  settings: Settings,
};

export default function App() {
  const [page, setPage] = useState('dashboard');
  const Page = pages[page] || Dashboard;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Sidebar active={page} onNav={setPage} />

      {/* Main */}
      <div style={{ marginLeft: 72, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Topbar */}
        <header style={{
          height: 60, background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 32px', position: 'sticky', top: 0, zIndex: 50,
        }}>
          {/* Search */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: '7px 14px', width: 240 }}>
            <Search size={14} color="var(--text-muted)" />
            <input placeholder="Search…" style={{ background: 'none', border: 'none', outline: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: 13, width: '100%' }} />
          </div>
          {/* Right */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', position: 'relative', display: 'flex' }}>
              <Bell size={18} strokeWidth={1.5} />
              <span style={{
                position: 'absolute', top: -3, right: -3,
                width: 8, height: 8, background: 'var(--accent-red)',
                borderRadius: '50%', border: '1.5px solid var(--bg-secondary)',
              }} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: '6px 12px', cursor: 'pointer' }}>
              <div style={{ width: 26, height: 26, borderRadius: 8, background: 'linear-gradient(135deg, var(--accent), #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={13} color="#fff" strokeWidth={2} />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>Alex Morgan</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflowY: 'auto' }}>
          <Page />
        </main>
      </div>
    </div>
  );
}
