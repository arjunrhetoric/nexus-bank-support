import React from 'react';
import { LayoutDashboard, Ticket, CreditCard, Bell, Settings, LogOut, Hexagon } from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'support', label: 'Support', icon: Ticket },
  { id: 'cards', label: 'Cards', icon: CreditCard },
  { id: 'alerts', label: 'Alerts', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ active, onNav }) {
  return (
    <aside style={{
      width: 72,
      minHeight: '100vh',
      background: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '24px 0',
      gap: 0,
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ marginBottom: 36, position: 'relative' }}>
        <div style={{
          width: 40, height: 40,
          background: 'linear-gradient(135deg, var(--accent), #6366f1)',
          borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 20px var(--accent-glow)',
        }}>
          <Hexagon size={20} color="#fff" fill="#ffffff33" strokeWidth={1.5} />
        </div>
      </div>

      {/* Nav */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%', padding: '0 10px', flex: 1 }}>
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button key={id} onClick={() => onNav(id)} title={label} style={{
              width: '100%', height: 46,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: isActive ? 'var(--accent-glow)' : 'transparent',
              border: 'none',
              borderRadius: 10,
              color: isActive ? 'var(--accent)' : 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              position: 'relative',
            }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = isActive ? 'var(--accent)' : 'var(--text-muted)'; e.currentTarget.style.background = isActive ? 'var(--accent-glow)' : 'transparent'; }}
            >
              {isActive && (
                <span style={{
                  position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
                  width: 3, height: 24, background: 'var(--accent)', borderRadius: '0 4px 4px 0',
                }} />
              )}
              <Icon size={18} strokeWidth={isActive ? 2 : 1.5} />
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <button title="Logout" style={{
        width: 46, height: 46,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'transparent', border: 'none',
        borderRadius: 10, color: 'var(--text-muted)',
        cursor: 'pointer', transition: 'all 0.2s',
        marginTop: 'auto',
      }}
        onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent-red)'; e.currentTarget.style.background = 'rgba(239,68,68,0.08)'; }}
        onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
      >
        <LogOut size={18} strokeWidth={1.5} />
      </button>
    </aside>
  );
}
