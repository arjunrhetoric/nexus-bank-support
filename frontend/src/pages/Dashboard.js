import React, { useState } from 'react';
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft, Eye, EyeOff, Wallet, Shield, Globe, Zap } from 'lucide-react';

const MOCK_ACCOUNT = {
  name: 'Alex Morgan',
  accountNo: '•••• •••• 4291',
  balance: 48_291.55,
  savings: 12_540.00,
  investments: 31_820.75,
  currency: 'USD',
};

const MOCK_TRANSACTIONS = [
  { id: 1, desc: 'Stripe Inc. — Salary', amount: +8500, date: 'Mar 25', type: 'credit', icon: '💼' },
  { id: 2, desc: 'AWS EC2 — Infrastructure', amount: -342.10, date: 'Mar 24', type: 'debit', icon: '☁️' },
  { id: 3, desc: 'Adobe Creative Cloud', amount: -54.99, date: 'Mar 22', type: 'debit', icon: '🎨' },
  { id: 4, desc: 'Freelance Payment', amount: +2200, date: 'Mar 20', type: 'credit', icon: '💡' },
  { id: 5, desc: 'Uber Eats', amount: -38.50, date: 'Mar 19', type: 'debit', icon: '🍔' },
];

const STATS = [
  { label: 'Monthly Spend', value: '$3,241', change: '+12%', up: false, icon: TrendingDown },
  { label: 'Monthly Income', value: '$10,700', change: '+8%', up: true, icon: TrendingUp },
  { label: 'Savings Rate', value: '24%', change: '+3%', up: true, icon: Zap },
  { label: 'Credit Score', value: '812', change: 'Excellent', up: true, icon: Shield },
];

function fmt(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
}

export default function Dashboard({ user }) {
  const [visible, setVisible] = useState(true);

  return (
    <div style={{ padding: '32px 32px 48px', maxWidth: 1100 }}>
      {/* Header */}
      <div className="fade-up" style={{ marginBottom: 32 }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>
          NEXUS BANK / DASHBOARD
        </p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, color: 'var(--text-primary)' }}>
          Good morning, {user?.name.split(' ')[0] || 'User'} 👋
        </h1>
      </div>

      {/* Balance Card */}
      <div className="fade-up fade-up-delay-1" style={{
        background: 'linear-gradient(135deg, #0f1e3a 0%, #0d1225 50%, #111827 100%)',
        border: '1px solid var(--border-bright)',
        borderRadius: 20,
        padding: '28px 32px',
        marginBottom: 24,
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative orb */}
        <div style={{
          position: 'absolute', top: -60, right: -60,
          width: 240, height: 240,
          background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <Wallet size={16} color="var(--text-muted)" strokeWidth={1.5} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', letterSpacing: 1 }}>
                TOTAL BALANCE — {MOCK_ACCOUNT.accountNo}
              </span>
              <button onClick={() => setVisible(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', padding: 0 }}>
                {visible ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 44, letterSpacing: -1, color: 'var(--text-primary)', lineHeight: 1 }}>
              {visible ? fmt(MOCK_ACCOUNT.balance) : '••••••••'}
            </div>
            <div style={{ marginTop: 8, display: 'flex', gap: 6, alignItems: 'center' }}>
              <span style={{
                background: 'rgba(16,185,129,0.12)', color: 'var(--accent-green)',
                borderRadius: 20, padding: '2px 10px',
                fontFamily: 'var(--font-mono)', fontSize: 11,
              }}>↑ 3.4% this month</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{
              background: 'rgba(255,255,255,0.04)', borderRadius: 14,
              padding: '14px 20px', textAlign: 'center', border: '1px solid var(--border)',
            }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>SAVINGS</p>
              <p style={{ fontWeight: 700, fontSize: 18, color: 'var(--accent-green)' }}>
                {visible ? fmt(MOCK_ACCOUNT.savings) : '••••'}
              </p>
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.04)', borderRadius: 14,
              padding: '14px 20px', textAlign: 'center', border: '1px solid var(--border)',
            }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>INVESTMENTS</p>
              <p style={{ fontWeight: 700, fontSize: 18, color: 'var(--accent)' }}>
                {visible ? fmt(MOCK_ACCOUNT.investments) : '••••'}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ display: 'flex', gap: 10, marginTop: 24, flexWrap: 'wrap' }}>
          {[
            { label: 'Send', icon: ArrowUpRight },
            { label: 'Receive', icon: ArrowDownLeft },
            { label: 'Transfer', icon: Globe },
            { label: 'Pay Bills', icon: Zap },
          ].map(({ label, icon: Icon }) => (
            <button key={label} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)',
              borderRadius: 10, padding: '8px 16px',
              color: 'var(--accent)', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13,
              cursor: 'pointer', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(59,130,246,0.18)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(59,130,246,0.1)'; e.currentTarget.style.transform = 'none'; }}
            >
              <Icon size={14} strokeWidth={2} /> {label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="fade-up fade-up-delay-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 28 }}>
        {STATS.map(({ label, value, change, up, icon: Icon }) => (
          <div key={label} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 16, padding: '18px 20px',
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-bright)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none'; }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: 1, textTransform: 'uppercase' }}>{label}</span>
              <Icon size={14} color={up ? 'var(--accent-green)' : 'var(--accent-red)'} />
            </div>
            <p style={{ fontWeight: 800, fontSize: 22, marginBottom: 4 }}>{value}</p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: up ? 'var(--accent-green)' : 'var(--accent-red)' }}>{change}</p>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="fade-up fade-up-delay-3" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontWeight: 700, fontSize: 16 }}>Recent Transactions</h2>
          <button style={{ background: 'none', border: 'none', color: 'var(--accent)', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>View all →</button>
        </div>
        {MOCK_TRANSACTIONS.map((tx, i) => (
          <div key={tx.id} style={{
            padding: '16px 24px',
            borderBottom: i < MOCK_TRANSACTIONS.length - 1 ? '1px solid var(--border)' : 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            transition: 'background 0.15s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: 'var(--bg-secondary)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: 18,
                border: '1px solid var(--border)',
              }}>{tx.icon}</div>
              <div>
                <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{tx.desc}</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>{tx.date}</p>
              </div>
            </div>
            <p style={{
              fontFamily: 'var(--font-mono)', fontWeight: 500, fontSize: 15,
              color: tx.type === 'credit' ? 'var(--accent-green)' : 'var(--text-secondary)',
            }}>
              {tx.type === 'credit' ? '+' : ''}{fmt(tx.amount)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
